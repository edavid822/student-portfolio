let matrixTasks = [];
let operationalStreak = 0;

document.addEventListener('DOMContentLoaded', () => {
    const syncTasks = localStorage.getItem('cde_tasks');
    const syncStreak = localStorage.getItem('cde_streak');
    const syncNotes = localStorage.getItem('cde_notes');

    if (syncTasks) matrixTasks = JSON.parse(syncTasks);
    if (syncStreak) operationalStreak = parseInt(syncStreak, 10) || 0;
    
    const notesBox = document.getElementById('quickNotes');
    if (notesBox && syncNotes) notesBox.value = syncNotes;

    const appendBtn = document.getElementById('addTaskBtn');
    if (appendBtn) {
        appendBtn.addEventListener('click', appendTaskItem);
    }

    const streakBtn = document.getElementById('resetStreakBtn');
    if (streakBtn) {
        streakBtn.addEventListener('click', () => {
            operationalStreak++;
            localStorage.setItem('cde_streak', operationalStreak);
            updateDashboardMetrics();
        });
    }

    if (notesBox) {
        notesBox.addEventListener('input', (e) => {
            localStorage.setItem('cde_notes', e.target.value);
        });
    }

    updateDashboardMetrics();
});

function updateDashboardMetrics() {
    const listElement = document.getElementById('taskList');
    const totalField = document.getElementById('statTotal');
    const completeField = document.getElementById('statCompleted');
    const pendingField = document.getElementById('statPending');
    const progressField = document.getElementById('statProgress');
    const streakField = document.getElementById('streakDays');

    if (streakField) streakField.innerText = operationalStreak;

    if (!listElement) return;

    listElement.innerHTML = '';

    const countTotal = matrixTasks.length;
    const countComplete = matrixTasks.filter(t => t.done).length;
    const countPending = countTotal - countComplete;
    const computedPercentage = countTotal > 0 ? Math.round((countComplete / countTotal) * 100) : 0;

    if (totalField) totalField.innerText = countTotal;
    if (completeField) completeField.innerText = countComplete;
    if (pendingField) pendingField.innerText = countPending;
    if (progressField) progressField.innerText = `${computedPercentage}%`;

    if (matrixTasks.length === 0) {
        listElement.innerHTML = `<div style="text-align:center; padding: 2rem; color: var(--text-muted); font-size: 0.9rem;">Operational pipeline is currently clear. Append new targets above.</div>`;
        return;
    }

    matrixTasks.forEach(task => {
        const item = document.createElement('div');
        item.className = `task-item ${task.done ? 'completed' : ''}`;
        
        let borderIndicator = 'var(--growth)';
        if (task.priority === 'High') borderIndicator = 'var(--accent)';
        if (task.priority === 'Medium') borderIndicator = 'var(--bg-accent)';
        item.style.borderLeftColor = borderIndicator;

        item.innerHTML = `
            <div class="task-left">
                <input type="checkbox" class="task-checkbox" ${task.done ? 'checked' : ''} onchange="toggleTaskExecution(${task.id})">
                <div class="task-details">
                    <span class="task-title-text">${task.title}</span>
                    <div class="task-meta">
                        <span style="color: ${borderIndicator}; font-weight:600;">${task.priority}</span>
                        <span>•</span>
                        <span>Domain: ${task.category}</span>
                        <span>•</span>
                        <span>Target: ${task.dueDate}</span>
                    </div>
                </div>
            </div>
            <div class="task-right">
                <button class="btn-delete" onclick="removeTaskItem(${task.id})" aria-label="Drop Target">Delete</button>
            </div>
        `;
        listElement.appendChild(item);
    });
}

function appendTaskItem() {
    const titleField = document.getElementById('taskName');
    const priorityField = document.getElementById('taskPriority');
    const catField = document.getElementById('taskCategory');
    const dateField = document.getElementById('taskDate');

    if (!titleField || !titleField.value.trim() || !dateField || !dateField.value) {
        alert('Required task details parameters are missing.');
        return;
    }

    const newTask = {
        id: Date.now(),
        title: titleField.value.trim(),
        priority: priorityField.value,
        category: catField.value,
        dueDate: dateField.value,
        done: false
    };

    matrixTasks.push(newTask);
    localStorage.setItem('cde_tasks', JSON.stringify(matrixTasks));
    
    titleField.value = '';
    dateField.value = '';
    
    updateDashboardMetrics();
}

function toggleTaskExecution(id) {
    matrixTasks = matrixTasks.map(t => {
        if (t.id === id) t.done = !t.done;
        return t;
    });
    localStorage.setItem('cde_tasks', JSON.stringify(matrixTasks));
    updateDashboardMetrics();
}

function removeTaskItem(id) {
    matrixTasks = matrixTasks.filter(t => t.id !== id);
    localStorage.setItem('cde_tasks', JSON.stringify(matrixTasks));
    updateDashboardMetrics();
}