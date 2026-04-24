// ==========================================
// LÓGICA DA APLICAÇÃO
// ==========================================

import { module1 } from './modules/module1.js';
import { module2 } from './modules/module2.js';
import { module3 } from './modules/module3.js';
import { module4 } from './modules/module4.js?v=4';
import { module5 } from './modules/module5.js';
import { module6 } from './modules/module6.js';
import { module7 } from './modules/module7.js';
import { module8 } from './modules/module8.js';
import { module9 } from './modules/module9.js';
import { module10 } from './modules/module10.js';
import { module11 } from './modules/module11.js';
import { module12 } from './modules/module12.js';

const courseData = {
    modules: [
        module1,
        module2,
        module3,
        module4,
        module5,
        module6,
        module7,
        module8,
        module9,
        module10,
        module11,
        module12
    ]
};

// State Management
let completedLessons = new Set();
let currentModuleId = null;
let currentLessonId = null;
let xp = 0;
let level = 1;
let lessonTimer = null;
let seconds = 0;
let achievements = new Set();

// Initialize
const initApp = () => {
    renderModules();
    updateProgress();

    // Check for saved progress (Simulation)
    if (localStorage.getItem('codelab_xp')) {
        xp = parseInt(localStorage.getItem('codelab_xp'));
        level = Math.floor(xp / 1000) + 1;
        document.getElementById('user-xp').textContent = xp;
        document.getElementById('user-level').textContent = `Nível ${level}`;

        // Load completed lessons (simulation)
        const saved = JSON.parse(localStorage.getItem('codelab_completed') || '[]');
        saved.forEach(id => completedLessons.add(id));
        updateProgress();
    }

    // Add event listeners for profile
    document.addEventListener('click', (e) => {
        const profile = document.getElementById('profile-dropdown');
        const btn = document.getElementById('profile-btn');
        if (!profile.contains(e.target) && !btn.contains(e.target)) {
            profile.classList.add('hidden');
        }
    });

    // Initialize drag and drop globally
    initDragAndDrop();
};

initApp();

function renderModules() {
    const container = document.getElementById('modules-container');
    container.innerHTML = courseData.modules.map(module => `
        <div class="glass-card rounded-xl p-6 relative overflow-hidden group">
            <div class="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition transform group-hover:scale-125">
                <i class="fas ${module.icon} text-6xl text-white"></i>
            </div>
            
            <div class="relative z-10">
                <div class="flex justify-between items-start mb-4">
                    <span class="px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${module.color} bg-opacity-20 text-white border border-white/10 uppercase tracking-wider">
                        ${module.title.split(':')[0]}
                    </span>
                    <span class="text-xs text-gray-400">
                        ${module.lessons.filter(l => completedLessons.has(l.id)).length}/${module.lessons.length} Aulas
                    </span>
                </div>
                
                <h3 class="text-xl font-bold mb-2">${module.title.split(':')[1]}</h3>
                <p class="text-sm text-gray-400 mb-6 h-10 line-clamp-2">${module.description}</p>
                
                <div class="space-y-2">
                    ${module.lessons.map(lesson => `
                        <button onclick="openLesson(${module.id}, ${lesson.id})" 
                            class="w-full text-left p-3 rounded-lg flex items-center justify-between transition group/btn ${completedLessons.has(lesson.id)
            ? 'bg-green-500/10 hover:bg-green-500/20 text-green-400'
            : 'bg-white/5 hover:bg-white/10 hover:translate-x-1'
        }">
                            <div class="flex items-center gap-3">
                                <i class="fas ${completedLessons.has(lesson.id) ? 'fa-check-circle' : 'fa-play-circle'} ${completedLessons.has(lesson.id) ? '' : 'text-gray-500 group-hover/btn:text-white'
        }"></i>
                                <span class="text-sm font-medium truncate max-w-[180px]">${lesson.title}</span>
                            </div>
                            <span class="text-xs text-gray-500">${lesson.duration}</span>
                        </button>
                    `).join('')}
                </div>
            </div>
            
            <div class="absolute bottom-0 left-0 w-full h-1 bg-white/10">
                <div class="h-full bg-gradient-to-r ${module.color}" 
                    style="width: ${(module.lessons.filter(l => completedLessons.has(l.id)).length / module.lessons.length) * 100}%"></div>
            </div>
        </div>
    `).join('');
}

function openLesson(moduleId, lessonId) {
    const module = courseData.modules.find(m => m.id === moduleId);
    const lesson = module.lessons.find(l => l.id === lessonId);

    currentModuleId = moduleId;
    currentLessonId = lessonId;

    // Reset global state for exercises
    seconds = 0;

    // Update breadcrumb
    document.getElementById('breadcrumb-module').textContent = module.title.split(':')[1] || module.title;
    document.getElementById('breadcrumb-lesson').textContent = lesson.title;

    // Update lesson content
    const contentArea = document.getElementById('lesson-content-area');
    contentArea.innerHTML = lesson.content;

    // Execute scripts in content
    const scripts = contentArea.getElementsByTagName('script');
    Array.from(scripts).forEach(script => {
        const newScript = document.createElement('script');
        Array.from(script.attributes).forEach(attr => newScript.setAttribute(attr.name, attr.value));
        newScript.textContent = script.textContent;
        document.body.appendChild(newScript);
        // Optional: remove after execution to keep DOM clean-ish, though functions remain
        // document.body.removeChild(newScript); 
    });

    // Render sidebar content (lesson list)
    const sidebar = document.getElementById('lesson-sidebar');

    sidebar.innerHTML = module.lessons.map((l, idx) => `
        <button onclick="openLesson(${moduleId}, ${l.id})" 
            class="w-full text-left p-3 rounded-lg flex items-center justify-between transition text-sm ${l.id === lessonId
            ? 'bg-primary/20 text-primary border border-primary/30'
            : completedLessons.has(l.id)
                ? 'text-green-400 hover:bg-green-500/10'
                : 'text-gray-400 hover:bg-white/5'
        }">
            <div class="flex items-center gap-3">
                <span class="text-xs font-mono opacity-50">${(idx + 1).toString().padStart(2, '0')}</span>
                <span class="truncate">${l.title}</span>
            </div>
            ${completedLessons.has(l.id) ? '<i class="fas fa-check-circle text-xs"></i>' : ''}
        </button>
    `).join('');

    // Update Module Progress Bar in Sidebar
    const completedInModule = module.lessons.filter(l => completedLessons.has(l.id)).length;
    const progressPercent = Math.round((completedInModule / module.lessons.length) * 100);
    document.getElementById('module-progress-bar').style.width = `${progressPercent}%`;
    document.getElementById('module-progress-text').textContent = `${progressPercent}% Concluído`;
    document.getElementById('module-lesson-count').textContent = `${completedInModule}/${module.lessons.length}`;

    // Switch Views
    document.getElementById('dashboard-view').classList.add('hidden');
    document.getElementById('lesson-view').classList.remove('hidden');

    // Scroll to top
    window.scrollTo(0, 0);

    startLessonTimer();

    // Re-initialize dynamic elements
    initDragAndDrop();
}

function previousLesson() {
    const module = courseData.modules.find(m => m.id === currentModuleId);
    const currentIndex = module.lessons.findIndex(l => l.id === currentLessonId);
    if (currentIndex > 0) {
        openLesson(currentModuleId, module.lessons[currentIndex - 1].id);
    }
}

function nextLesson() {
    const module = courseData.modules.find(m => m.id === currentModuleId);
    const currentIndex = module.lessons.findIndex(l => l.id === currentLessonId);
    if (currentIndex < module.lessons.length - 1) {
        openLesson(currentModuleId, module.lessons[currentIndex + 1].id);
    } else {
        showNotification('Parabéns! Você finalizou este módulo.', 'success');
        showDashboard();
    }
}

function showDashboard() {
    document.getElementById('lesson-view').classList.add('hidden');
    document.getElementById('dashboard-view').classList.remove('hidden');

    // Update dashboard data in case it changed
    renderModules();
    updateProgress();

    clearInterval(lessonTimer);
    window.scrollTo(0, 0);
}

function startLessonTimer() {
    clearInterval(lessonTimer);
    const timeDisplay = document.getElementById('lesson-timer');

    lessonTimer = setInterval(() => {
        seconds++;
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        timeDisplay.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }, 1000);
}

function markAsComplete() {
    if (!completedLessons.has(currentLessonId)) {
        completedLessons.add(currentLessonId);

        // Add XP
        const xpGain = 100; // Base XP per lesson
        xp += xpGain;

        // Level up logic
        const newLevel = Math.floor(xp / 1000) + 1;
        if (newLevel > level) {
            level = newLevel;
            showNotification(`Level Up! Você chegou ao nível ${level}!`, 'success');
            triggerConfetti();
        }

        // Awards
        if (completedLessons.size === 1) unlockAchievement('Primeiros Passos');
        if (completedLessons.size === 5) unlockAchievement('Dedicação Total');

        // Save
        localStorage.setItem('codelab_xp', xp);
        localStorage.setItem('codelab_completed', JSON.stringify([...completedLessons]));

        // UI Updates
        updateProgress();
        renderModules();

        // Sidebar update if in lesson view
        if (!document.getElementById('lesson-view').classList.contains('hidden')) {
            // Refresh sidebar to show checkmark
            // Note: openLesson re-renders sidebar, so we could just re-call it or manually update DOM
            // Simpler: Just refresh the view logic or let user navigate
            openLesson(currentModuleId, currentLessonId);
        }

        showNotification(`Aula concluída! +${xpGain} XP`, 'success');
        triggerConfetti();

        // Auto-navigate to next after delay or just stay? 
        // User might want to review. Let's stay but maybe show a "Next" pulse or similar.
        // For now, removing the auto-close to keep user in flow.
    } else {
        showNotification('Aula já concluída!', 'info');
    }
}

function updateProgress() {
    // Top Stats
    document.getElementById('user-xp').textContent = xp;
    document.getElementById('user-level').textContent = `Nível ${level}`;

    // Calculate total progress
    const totalLessons = courseData.modules.reduce((acc, mod) => acc + mod.lessons.length, 0);
    const completedCount = completedLessons.size;
    const percentage = Math.round((completedCount / totalLessons) * 100) || 0;

    document.getElementById('overall-progress').textContent = `${percentage}%`;
    document.getElementById('progress-circle').style.strokeDashoffset = 440 - (440 * percentage / 100);

    // Hours (simulation)
    const hours = Math.floor(seconds / 3600) + (completedCount * 1); // 1h average per lesson
    document.getElementById('total-hours').textContent = `${hours}h`;
}

function unlockAchievement(title) {
    if (!achievements.has(title)) {
        achievements.add(title);
        showNotification(`Conquista Desbloqueada: ${title}`, 'success');
    }
}

function showNotification(message, type = 'info') {
    const notif = document.createElement('div');
    notif.className = `notification glass border-l-4 ${type === 'success' ? 'border-green-500 text-green-400' :
        type === 'warning' ? 'border-orange-500 text-orange-400' :
            'border-blue-500 text-blue-400'
        }`;
    notif.innerHTML = `
        <div class="flex items-center gap-3">
            <i class="fas ${type === 'success' ? 'fa-check-circle' :
            type === 'warning' ? 'fa-exclamation-triangle' :
                'fa-info-circle'
        }"></i>
            <span>${message}</span>
        </div>
    `;

    document.body.appendChild(notif);

    setTimeout(() => {
        notif.classList.add('hiding');
        setTimeout(() => notif.remove(), 300);
    }, 4000);
}

function toggleProfile() {
    const profile = document.getElementById('profile-dropdown');
    profile.classList.toggle('hidden');
}

function triggerConfetti() {
    const colors = ['#6366f1', '#ec4899', '#22c55e', '#eab308'];

    for (let i = 0; i < 50; i++) {
        const conf = document.createElement('div');
        conf.style.position = 'fixed';
        conf.style.width = '10px';
        conf.style.height = '10px';
        conf.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        conf.style.left = Math.random() * 100 + 'vw';
        conf.style.top = '-10px';
        conf.style.zIndex = '9999';
        conf.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        document.body.appendChild(conf);

        const animation = conf.animate([
            { transform: `translate(0, 0) rotate(0deg)`, opacity: 1 },
            { transform: `translate(${Math.random() * 100 - 50}px, 100vh) rotate(${Math.random() * 360}deg)`, opacity: 0 }
        ], {
            duration: 1500 + Math.random() * 2000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });

        animation.onfinish = () => conf.remove();
    }
}

// ==========================================
// EXERCISE LOGIC
// ==========================================

function toggleCheckbox(id) {
    const input = document.getElementById(id);
    input.checked = !input.checked;

    // Visual update
    const div = input.parentElement;
    if (input.checked) {
        div.classList.add('bg-green-500/20', 'border', 'border-green-500/50');
        div.classList.remove('bg-black/20');
        div.querySelector('i')?.classList.replace('text-gray-500', 'text-green-400');
    } else {
        div.classList.remove('bg-green-500/20', 'border', 'border-green-500/50');
        div.classList.add('bg-black/20');
    }
}

function checkExercise1() {
    const answers = {
        'ex1-1': true,  // Receita: Sim
        'ex1-2': true,  // IKEA: Sim
        'ex1-3': false, // Sonho: Não
        'ex1-4': true   // Manual: Sim
    };

    let correct = true;
    let message = '';

    for (const [id, isAlgo] of Object.entries(answers)) {
        const input = document.getElementById(id);
        if (input.checked !== isAlgo) {
            correct = false;
        }
    }

    const feedback = document.getElementById('ex1-feedback');
    feedback.classList.remove('hidden');

    if (correct) {
        feedback.innerHTML = '<div class="text-green-400"><i class="fas fa-check-circle mr-2"></i>Parabéns! Você identificou corretamente os algoritmos.</div>';
        markAsComplete();
    } else {
        feedback.innerHTML = '<div class="text-orange-400"><i class="fas fa-exclamation-circle mr-2"></i>Algumas respostas estão incorretas. Lembre-se: algoritmos são sequências claras de passos definidos.</div>';
    }
}

// Lab 1 - Sistema de Reordenação Interativa
let selectedItem = null;

function moveItem(el) {
    // Se nenhum item selecionado, selecionar este
    if (!selectedItem) {
        // Remover seleção anterior
        document.querySelectorAll('.draggable-item').forEach(item => {
            item.classList.remove('ring-2', 'ring-primary', 'bg-primary/20');
        });

        // Remover botões anteriores
        hideMoveButtons();

        // Selecionar este item
        selectedItem = el;
        el.classList.add('ring-2', 'ring-primary', 'bg-primary/20');

        // Mostrar botões de movimento
        showMoveButtons(el);
    } else {
        // Se outro item já selecionado, trocar posições
        if (selectedItem !== el) {
            swapElements(selectedItem, el);
        }

        // Desselecionar
        selectedItem.classList.remove('ring-2', 'ring-primary', 'bg-primary/20');
        hideMoveButtons();
        selectedItem = null;
    }
}

function swapElements(el1, el2) {
    const parent = el1.parentNode;
    const next1 = el1.nextSibling === el2 ? el1 : el1.nextSibling;
    el2.parentNode.insertBefore(el1, el2);
    parent.insertBefore(el2, next1);
}

function moveUp(el) {
    const prev = el.previousElementSibling;
    if (prev) {
        el.parentNode.insertBefore(el, prev);
    }
}

function moveDown(el) {
    const next = el.nextElementSibling;
    if (next) {
        el.parentNode.insertBefore(next, el);
    }
}

function showMoveButtons(el) {
    // Adicionar botões de seta temporariamente
    if (!el.querySelector('.move-buttons')) {
        const buttons = document.createElement('div');
        buttons.className = 'move-buttons inline-flex gap-1 ml-auto';
        buttons.innerHTML = `
            <button onclick="event.stopPropagation(); moveUp(this.closest('.draggable-item'))" 
                    class="px-2 py-1 bg-primary/30 rounded hover:bg-primary/50 text-xs transition">
                <i class="fas fa-arrow-up"></i>
            </button>
            <button onclick="event.stopPropagation(); moveDown(this.closest('.draggable-item'))" 
                    class="px-2 py-1 bg-primary/30 rounded hover:bg-primary/50 text-xs transition">
                <i class="fas fa-arrow-down"></i>
            </button>
        `;
        el.appendChild(buttons);
    }
}

function hideMoveButtons() {
    document.querySelectorAll('.move-buttons').forEach(btn => btn.remove());
}

function checkLab1() {
    const container = document.getElementById('lab1-container');
    const items = Array.from(container.children);
    const order = items.map(i => i.dataset.order);

    if (JSON.stringify(order) === JSON.stringify(['1', '2', '3', '4'])) {
        showNotification('Ordem correta! Parabéns!', 'success');
        markAsComplete();
    } else {
        showNotification('A ordem não parece correta. Tente novamente.', 'warning');
    }
}

// Memory functions
function allocateMemory(index) {
    const cell = document.getElementById(`cell-${index}`);
    if (cell.classList.contains('filled')) return;

    const val = Math.floor(Math.random() * 255);
    const hex = val.toString(16).toUpperCase().padStart(2, '0');

    cell.classList.add('filled');
    cell.querySelector('.empty-text').innerHTML = `
        <span class="text-green-400">0x${hex}</span>
        <div class="text-[10px] text-gray-300">${val}</div>
    `;

    const log = document.getElementById('memory-log');
    log.innerHTML += `<div class="text-green-400">> Alocado 1 byte no end. 0x${(index * 4).toString(16).toUpperCase()}</div>`;
    log.scrollTop = log.scrollHeight;
}

function allocateVariable(name, value, type) {
    const grid = document.getElementById('memory-grid');
    const cells = Array.from(grid.children);
    const emptyDetails = cells.map((c, i) => ({ el: c, idx: i, free: !c.classList.contains('filled') }));

    // Find free block
    const needed = type === 'inteiro' ? 2 : type === 'real' ? 4 : type === 'caractere' ? 1 : 1;
    let startIdx = -1;

    for (let i = 0; i < emptyDetails.length - needed + 1; i++) {
        let valid = true;
        for (let j = 0; j < needed; j++) {
            if (!emptyDetails[i + j].free) valid = false;
        }
        if (valid) {
            startIdx = i;
            break;
        }
    }

    if (startIdx !== -1) {
        // Allocate
        const colors = { 'inteiro': 'blue', 'real': 'green', 'caractere': 'pink' };
        const color = colors[type] || 'gray';

        for (let i = 0; i < needed; i++) {
            const cell = cells[startIdx + i];
            cell.classList.add('filled', `border-${color}-500`);
            cell.querySelector('.empty-text').innerHTML = `
                <span class="text-${color}-400 text-xs">${name}</span>
            `;
        }

        const log = document.getElementById('memory-log');
        log.innerHTML += `<div class="text-blue-400">> Var '${name}' (${type}) alocada: ${needed} bytes</div>`;
        log.scrollTop = log.scrollHeight;
    } else {
        showNotification('Memória insuficiente contígua!', 'error');
    }
}

function clearMemory() {
    document.querySelectorAll('.memory-cell').forEach(cell => {
        cell.classList.remove('filled', 'border-blue-500', 'border-green-500', 'border-pink-500');
        cell.querySelector('.text-xs').className = 'text-xs text-gray-400'; // Reset address color
        cell.querySelector('.empty-text').textContent = 'Vazio';
    });
    document.getElementById('memory-log').innerHTML = '<div class="text-gray-500">// Memória limpa</div>';
}

function checkBitsAnswer() {
    const input = document.getElementById('bits-in-byte');
    const feedback = document.getElementById('memory-exercise-feedback');
    if (input && input.value === '8') {
        feedback.innerHTML = '<div class="text-green-400">✓ Correto! 1 byte = 8 bits</div>';
        feedback.classList.remove('hidden');
    } else {
        feedback.innerHTML = '<div class="text-red-400">✗ Incorreto. Lembre-se: 1 byte possui 8 bits</div>';
        feedback.classList.remove('hidden');
    }
}

function checkKbAnswer() {
    const input = document.getElementById('bytes-in-kb');
    const feedback = document.getElementById('memory-exercise-feedback');
    if (input && input.value === '1024') {
        feedback.innerHTML = '<div class="text-green-400">✓ Correto! 1 KB = 1024 bytes</div>';
        feedback.classList.remove('hidden');
    } else {
        feedback.innerHTML = '<div class="text-red-400">✗ Incorreto. 1 KB = 1024 bytes (não 1000)</div>';
        feedback.classList.remove('hidden');
    }
}

function checkName(btn, isValid) {
    const row = btn.closest('.flex');
    const buttons = row.querySelectorAll('button');

    buttons.forEach(b => {
        b.classList.remove('bg-green-500/40', 'bg-red-500/40');
        b.classList.add('bg-white/10');
    });

    if (isValid) {
        btn.classList.remove('bg-white/10');
        btn.classList.add('bg-green-500/40');
    } else {
        btn.classList.remove('bg-white/10');
        btn.classList.add('bg-red-500/40');
    }

    // Check if all answered
    const allRows = document.querySelectorAll('#naming-exercise > div');
    let answered = 0;
    allRows.forEach(r => {
        if (r.querySelector('.bg-green-500/40') || r.querySelector('.bg-red-500/40')) {
            answered++;
        }
    });

    if (answered === allRows.length) {
        const score = document.getElementById('naming-score');
        score.textContent = `Exercício completado!`;
        score.classList.remove('hidden');
    }
}

function showTypeDetails(type) {
    const panel = document.getElementById('type-details-panel');
    const title = document.getElementById('type-title');
    const content = document.getElementById('type-content');

    const details = {
        inteiro: {
            title: 'Tipo Inteiro',
            content: `
                <div class="space-y-3">
                    <p>Armazena números inteiros positivos ou negativos, sem casas decimais.</p>
                    <div class="code-editor p-3 text-sm">
                        <span class="syntax-keyword">var</span><br>
                        <span class="syntax-string">idade</span>: <span class="syntax-keyword">inteiro</span> ← <span class="syntax-number">25</span><br>
                        <span class="syntax-string">temperatura</span>: <span class="syntax-keyword">inteiro</span> ← <span class="syntax-number">-10</span>
                    </div>
                    <p class="text-sm text-gray-400">Faixa típica: -32.768 a 32.767 (2 bytes)</p>
                </div>
            `
        },
        real: {
            title: 'Tipo Real',
            content: `
                <div class="space-y-3">
                    <p>Armazena números com casas decimais (ponto flutuante).</p>
                    <div class="code-editor p-3 text-sm">
                        <span class="syntax-keyword">var</span><br>
                        <span class="syntax-string">preco</span>: <span class="syntax-keyword">real</span> ← <span class="syntax-number">19.99</span><br>
                        <span class="syntax-string">pi</span>: <span class="syntax-keyword">real</span> ← <span class="syntax-number">3.14159</span>
                    </div>
                    <p class="text-sm text-gray-400">Precisão de aproximadamente 6-7 dígitos decimais</p>
                </div>
            `
        },
        caractere: {
            title: 'Tipo Caractere',
            content: `
                <div class="space-y-3">
                    <p>Armazena texto e caracteres individuais.</p>
                    <div class="code-editor p-3 text-sm">
                        <span class="syntax-keyword">var</span><br>
                        <span class="syntax-string">nome</span>: <span class="syntax-keyword">caractere</span>[50] ← <span class="syntax-string">"Maria"</span><br>
                        <span class="syntax-string">inicial</span>: <span class="syntax-keyword">caractere</span> ← <span class="syntax-string">'M'</span>
                    </div>
                    <p class="text-sm text-gray-400">Usa aspas duplas para textos, simples para caracteres</p>
                </div>
            `
        },
        logico: {
            title: 'Tipo Lógico',
            content: `
                <div class="space-y-3">
                    <p>Armazena valores booleanos: VERDADEIRO ou FALSO.</p>
                    <div class="code-editor p-3 text-sm">
                        <span class="syntax-keyword">var</span><br>
                        <span class="syntax-string">aprovado</span>: <span class="syntax-keyword">logico</span> ← <span class="syntax-keyword">verdadeiro</span><br>
                        <span class="syntax-string">reprovado</span>: <span class="syntax-keyword">logico</span> ← <span class="syntax-keyword">falso</span>
                    </div>
                    <p class="text-sm text-gray-400">Fundamental para estruturas de decisão</p>
                </div>
            `
        }
    };

    const info = details[type];
    if (info) {
        title.textContent = info.title;
        content.innerHTML = info.content;
        panel.classList.remove('hidden');
    }
}

// Drag and drop for classification
function allowDrop(ev) {
    ev.preventDefault();
    ev.currentTarget.classList.add('drag-over');
}

function drag(ev) {
    ev.dataTransfer.setData("text", ev.target.dataset.type);
    ev.dataTransfer.setData("elementId", ev.target.id || Math.random().toString(36));
    ev.target.classList.add('dragging');
}

function drop(ev) {
    ev.preventDefault();
    ev.currentTarget.classList.remove('drag-over');

    const dataType = ev.dataTransfer.getData("text");
    const targetType = ev.currentTarget.dataset.accept;

    // Find dragged element
    const dragged = document.querySelector('.dragging');
    if (dragged) {
        dragged.classList.remove('dragging');

        if (dataType === targetType) {
            ev.currentTarget.appendChild(dragged);
            dragged.classList.add('bg-green-500/20', 'border-green-500/50');

            // Update count
            const count = ev.currentTarget.querySelectorAll('.draggable-item').length;
            ev.currentTarget.querySelector('.drop-count').textContent = `${count} item${count !== 1 ? 's' : ''}`;
        } else {
            showNotification('Tipo incorreto! Tente novamente.', 'warning');
        }
    }
}

function initDragAndDrop() {
    // Initialize any drag and drop elements
    document.querySelectorAll('.drop-zone').forEach(zone => {
        zone.addEventListener('dragleave', () => {
            zone.classList.remove('drag-over');
        });
    });
}

function checkClassification() {
    const zones = document.querySelectorAll('.drop-zone');
    let allCorrect = true;
    let totalItems = 0;
    let correctItems = 0;

    zones.forEach(zone => {
        const expected = zone.dataset.accept;
        const items = zone.querySelectorAll('.draggable-item');

        items.forEach(item => {
            totalItems++;
            if (item.dataset.type === expected) {
                correctItems++;
            } else {
                allCorrect = false;
            }
        });
    });

    const feedback = document.getElementById('classification-feedback');
    feedback.classList.remove('hidden');

    if (totalItems === 0) {
        feedback.innerHTML = '<div class="text-yellow-400">Arraste os itens para as categorias primeiro!</div>';
    } else if (allCorrect && totalItems === 8) {
        feedback.innerHTML = '<div class="text-green-400 text-lg"><i class="fas fa-trophy mr-2"></i>Perfeito! Todos os itens classificados corretamente!</div>';
        markAsComplete();
    } else {
        feedback.innerHTML = `<div class="text-orange-400">Você classificou ${correctItems} de ${totalItems} itens corretamente. Continue tentando!</div>`;
    }
}

function addFlowPiece(type) {
    const area = document.getElementById('flowchart-area');

    // Clear initial message
    if (area.querySelector('.text-gray-500')) {
        area.innerHTML = '';
    }

    const pieces = {
        start: { text: 'Início', color: 'green', icon: 'fa-play' },
        input: { text: 'Entrada', color: 'blue', icon: 'fa-keyboard' },
        process: { text: 'Processo', color: 'purple', icon: 'fa-cog' },
        output: { text: 'Saída', color: 'orange', icon: 'fa-desktop' },
        end: { text: 'Fim', color: 'red', icon: 'fa-stop' }
    };

    const piece = pieces[type];
    const div = document.createElement('div');
    div.className = `flex items-center gap-2 p-3 rounded bg-${piece.color}-500/20 border border-${piece.color}-500/50 mb-2`;
    div.innerHTML = `
        <i class="fas ${piece.icon} text-${piece.color}-400"></i>
        <span>${piece.text}</span>
        <button onclick="this.parentElement.remove()" class="ml-auto text-gray-400 hover:text-red-400">
            <i class="fas fa-times"></i>
        </button>
    `;

    area.appendChild(div);
}

function clearFlowchart() {
    const area = document.getElementById('flowchart-area');
    area.innerHTML = '<div class="text-center text-gray-500 text-sm py-8">Clique nas peças à esquerda para construir</div>';
}

function checkFlowchart() {
    const area = document.getElementById('flowchart-area');
    const pieces = area.querySelectorAll('[class*="bg-"]');

    if (pieces.length === 0) {
        showNotification('Adicione peças ao fluxograma primeiro!', 'warning');
        return;
    }

    // Simple validation: should have start and end
    const hasStart = Array.from(pieces).some(p => p.innerHTML.includes('Início'));
    const hasEnd = Array.from(pieces).some(p => p.innerHTML.includes('Fim'));

    if (hasStart && hasEnd) {
        showNotification('Fluxograma válido! Boa estrutura.', 'success');
        markAsComplete();
    } else {
        showNotification('O fluxograma deve ter Início e Fim!', 'warning');
    }
}

function calculate() {
    const a = parseFloat(document.getElementById('calc-a').value) || 0;
    const b = parseFloat(document.getElementById('calc-b').value) || 0;
    const op = document.getElementById('calc-op').value;
    let result;
    let expression;

    switch (op) {
        case '+':
            result = a + b;
            expression = `${a} + ${b} = ${result}`;
            break;
        case '-':
            result = a - b;
            expression = `${a} - ${b} = ${result}`;
            break;
        case '*':
            result = a * b;
            expression = `${a} × ${b} = ${result}`;
            break;
        case '/':
            result = b !== 0 ? (a / b).toFixed(2) : 'Erro';
            expression = b !== 0 ? `${a} ÷ ${b} = ${result}` : 'Divisão por zero!';
            break;
        case '%':
            result = b !== 0 ? a % b : 'Erro';
            expression = b !== 0 ? `${a} % ${b} = ${result}` : 'Divisão por zero!';
            break;
        case '^':
            result = Math.pow(a, b);
            expression = `${a} ^ ${b} = ${result}`;
            break;
        default:
            result = 0;
            expression = 'Operação inválida';
    }

    document.getElementById('calc-result').textContent = result;
    document.getElementById('calc-expression').textContent = expression;
    document.getElementById('calc-expression').className = 'font-mono text-lg text-center ' + (result === 'Erro' ? 'text-red-400' : 'text-green-400');
}

function checkExpression() {
    const input = document.getElementById('challenge-expr');
    const feedback = document.getElementById('expr-feedback');
    const correct = 37; // (10 + 5) * 2 - 8 / 4 + 3^2 = 15*2 - 2 + 9 = 30 - 2 + 9 = 37

    if (input && parseInt(input.value) === correct) {
        feedback.innerHTML = '<div class="text-green-400 text-lg"><i class="fas fa-trophy mr-2"></i>Correto! Excelente cálculo!</div>';
        feedback.classList.remove('hidden');
        markAsComplete();
    } else {
        feedback.innerHTML = '<div class="text-red-400">Incorreto. Lembre-se da precedência: parênteses → potência → multiplicação/divisão → adição/subtração</div>';
        feedback.classList.remove('hidden');
    }
}

function checkDecomposition() {
    const textarea = document.getElementById('decomp-exercise');
    const feedback = document.getElementById('decomp-feedback');

    if (textarea && textarea.value.trim().split('\n').length >= 5) {
        feedback.innerHTML = '<div class="text-green-400 mt-2"><i class="fas fa-check-circle mr-2"></i>Boa decomposição! Você dividiu o problema em partes menores.</div>';
        feedback.classList.remove('hidden');
        markAsComplete();
    } else {
        feedback.innerHTML = '<div class="text-yellow-400 mt-2"><i class="fas fa-exclamation-circle mr-2"></i>Tente dividir em pelo menos 5 passos claros.</div>';
        feedback.classList.remove('hidden');
    }
}

function checkCodeCorrection() {
    const textarea = document.getElementById('code-correction');
    const feedback = document.getElementById('code-feedback') || document.createElement('div');
    if (!document.getElementById('code-feedback')) {
        feedback.id = 'code-feedback';
        textarea.parentNode.insertBefore(feedback, textarea.nextSibling);
    }
    const code = textarea.value;

    // Erro 1: usar print em vez de escreva (e preferencialmente com Hello World)
    const fix1 = /print/i.test(code) && /hello\s*world/i.test(code);
    // Erro 2: formatar decimais com ponto
    const fix2 = /10\.5/.test(code);
    // Erro 3: if minúsculo
    const fix3 = /if\s+/i.test(code);
    // Erro 4: print("Aprovado")
    const fix4 = /aprovado/i.test(code) && !/escreva/i.test(code);

    const fixes = [fix1, fix2, fix3, fix4];
    const correct = fixes.filter(x => x).length;

    feedback.classList.remove('hidden');
    feedback.className = "mt-4 p-4 rounded-xl border";

    if (correct === fixes.length) {
        feedback.classList.add('bg-green-500/10', 'border-green-500/30', 'text-green-400');
        feedback.innerHTML = '<i class="fas fa-check-circle mr-2"></i>Parabéns! Você corrigiu os 4 erros do código Python de forma perfeita!';
        markAsComplete();
    } else {
        feedback.classList.add('bg-yellow-500/10', 'border-yellow-500/30', 'text-yellow-400');
        const dicas = [];
        if (!fix1) dicas.push('Erro 1: use exatamente <code>print("Hello World")</code>');
        if (!fix2) dicas.push('Erro 2: use ponto para decimais como <code>10.5</code>');
        if (!fix3) dicas.push('Erro 3: use <code>if</code> em minúsculo e termine com dois-pontos <code>:</code>');
        if (!fix4) dicas.push('Erro 4: a saída deve ser <code>print("Aprovado")</code>');
        
        feedback.innerHTML = `<div><i class="fas fa-exclamation-circle mr-2"></i>Você acertou ${correct} de 4 pontos.</div>
                              <div class="mt-2 text-sm text-gray-300">Dicas:<ul class="list-disc ml-5 mt-1"><li>${dicas.join('</li><li>')}</li></ul></div>`;
    }
}

function runFirstCode() {
    const textarea = document.getElementById('first-code');
    const output = document.getElementById('code-output');

    if (textarea && output) {
        output.classList.remove('hidden');
        const code = textarea.value;

        if (code.includes('print') && (code.includes('Olá') || code.includes('Ola'))) {
            output.innerHTML = `
                <div class="text-green-400 mb-2"><i class="fas fa-check-circle mr-2"></i>Programa executado com sucesso!</div>
                <div class="border-t border-white/10 pt-2 mt-2">
                    <div class="text-gray-400 text-xs mb-1">Saída:</div>
                    <div class="text-white">Olá, Mundo!</div>
                    <div class="text-white">[Seu nome aqui]</div>
                </div>
            `;
            markAsComplete();
        } else {
            output.innerHTML = `
                <div class="text-yellow-400 mb-2"><i class="fas fa-exclamation-triangle mr-2"></i>Verifique se incluiu "Olá, Mundo!" e seu nome</div>
            `;
        }
    }
}

function checkPattern() {
    const p1 = document.getElementById('pattern-1');
    const p2 = document.getElementById('pattern-2');
    const feedback = document.getElementById('pattern-feedback');

    if (p1 && p2 && p1.value === '32' && p2.value === '64') {
        feedback.innerHTML = '<div class="text-green-400 text-lg"><i class="fas fa-trophy mr-2"></i>Correto! Padrão: potências de 2 (2^n)</div>';
        feedback.classList.remove('hidden');
        markAsComplete();
    } else {
        feedback.innerHTML = '<div class="text-red-400">Observe: cada número é o dobro do anterior (×2)</div>';
        feedback.classList.remove('hidden');
    }
}

function saveFirstCode() {
    showNotification('Código salvo com sucesso!', 'success');
}

function testProject() {
    const results = document.getElementById('project-test-results');
    const cases = document.getElementById('test-cases');

    results.classList.remove('hidden');
    cases.innerHTML = `
        <div class="p-3 rounded bg-green-500/10 border border-green-500/30">
            <div class="flex justify-between">
                <span>Caso 1: Notas 8.0 e 7.0</span>
                <span class="text-green-400">✓ Aprovado (Média: 7.5)</span>
            </div>
        </div>
        <div class="p-3 rounded bg-red-500/10 border border-red-500/30">
            <div class="flex justify-between">
                <span>Caso 2: Notas 5.0 e 6.0</span>
                <span class="text-red-400">✗ Reprovado (Média: 5.5)</span>
            </div>
        </div>
        <div class="p-3 rounded bg-green-500/10 border border-green-500/30">
            <div class="flex justify-between">
                <span>Caso 3: Notas 6.0 e 6.0</span>
                <span class="text-green-400">✓ Aprovado (Média: 6.0)</span>
            </div>
        </div>
    `;
}

function submitProject() {
    showNotification('Projeto enviado para avaliação!', 'success');
    markAsComplete();
}

function checkDeclPi() {
    showNotification('Revisão: const PI = 3.14159', 'info');
}

function checkDeclIdade() {
    showNotification('Revisão: var idade: inteiro', 'info');
}

function showOperator(op) {
    showNotification(`Operador ${op} selecionado. Use a calculadora abaixo.`, 'info');
}

// Exposing functions to global scope (required due to type='module')
window.renderModules = renderModules;
window.openLesson = openLesson;
window.previousLesson = previousLesson;
window.nextLesson = nextLesson;
window.showDashboard = showDashboard;
window.startLessonTimer = startLessonTimer;
window.markAsComplete = markAsComplete;
window.updateProgress = updateProgress;
window.unlockAchievement = unlockAchievement;
window.showNotification = showNotification;
window.toggleProfile = toggleProfile;
window.triggerConfetti = triggerConfetti;
window.toggleCheckbox = toggleCheckbox;
window.checkExercise1 = checkExercise1;
window.moveItem = moveItem;
window.swapElements = swapElements;
window.moveUp = moveUp;
window.moveDown = moveDown;
window.showMoveButtons = showMoveButtons;
window.hideMoveButtons = hideMoveButtons;
window.checkLab1 = checkLab1;
window.allocateMemory = allocateMemory;
window.allocateVariable = allocateVariable;
window.clearMemory = clearMemory;
window.checkBitsAnswer = checkBitsAnswer;
window.checkKbAnswer = checkKbAnswer;
window.checkName = checkName;
window.showTypeDetails = showTypeDetails;
window.allowDrop = allowDrop;
window.drag = drag;
window.drop = drop;
window.initDragAndDrop = initDragAndDrop;
window.checkClassification = checkClassification;
window.addFlowPiece = addFlowPiece;
window.clearFlowchart = clearFlowchart;
window.checkFlowchart = checkFlowchart;
window.calculate = calculate;
window.checkExpression = checkExpression;
window.checkDecomposition = checkDecomposition;
window.checkPattern = checkPattern;
window.checkCodeCorrection = checkCodeCorrection;
window.runFirstCode = runFirstCode;
window.saveFirstCode = saveFirstCode;
window.testProject = testProject;
window.submitProject = submitProject;
window.checkDeclPi = checkDeclPi;
window.checkDeclIdade = checkDeclIdade;
window.showOperator = showOperator;