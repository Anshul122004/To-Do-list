const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const emptyState = document.getElementById('emptyState');
const taskCount = document.getElementById('taskCount');
const clearBtn = document.getElementById('clearBtn');
const filterBtns = document.querySelectorAll('.filter-btn');


addBtn.addEventListener('click', function(){
    const taskText=taskInput.value.trim();
    if(taskText==='') return;
    const li=document.createElement('li');
    li.className='task-item';
    li.innerHTML=`
        <div class="task-checkbox"></div>
        <span class="task-text">${taskText}</span>
        <button class="delete-btn">X</button>
    `;
    taskList.appendChild(li);
    emptyState.style.display='none';
    taskInput.value='';
    updateCount();
})

taskList.addEventListener('click', function(e){
    if(e.target.classList.contains('task-checkbox')){
        const checkbox=e.target;
        const taskText=checkbox.nextElementSibling;
        checkbox.classList.toggle('checked');
        taskText.classList.toggle('done');
        e.target.parentElement.classList.toggle('done-item')
        updateCount();
    }
    if(e.target.classList.contains('delete-btn')){
        const taskItem=e.target.parentElement;
        taskItem.remove();
        updateCount();
        const remaining=taskList.querySelectorAll('.task-item');
        if(remaining.length===0){
            emptyState.style.display='block';
        }
    }
})

function updateCount(){
    const activeTasks=taskList.querySelectorAll('.task-text:not(.done-item)');
    const count=activeTasks.length;
    if(count===1){
        taskCount.textContent='1 task left';
    } else {
        taskCount.textContent=count+' tasks left';
    }
}

filterBtns.forEach(function(btn){
    btn.addEventListener('click', function(){
        filterBtns.forEach(function(b){
            b.classList.remove('active');
        })
        btn.classList.add('active');
        const filter=btn.getAttribute('data-filter');
        const alltasks=taskList.querySelectorAll('.task-item');
        alltasks.forEach(function(task){
            if(filter==='all'){
                task.style.display='flex';
            }
            else if(filter==='active'){
                if(task.classList.contains('done-item')){
                    task.style.display='none';
                } else {
                    task.style.display='flex';
                }
            }
            else if(filter==='completed'){
                if(task.classList.contains('done-item')){
                    task.style.display='flex';
                } else {
                    task.style.display='none';
                }
            }
        })
    })
})

clearBtn.addEventListener('click', function(){
    const completedTasks=taskList.querySelectorAll('.done-item');
    completedTasks.forEach(function(task){
        task.remove();
    })
    const remaining = taskList.querySelectorAll('.task-item');
    if (remaining.length === 0) {
        emptyState.style.display = 'block';
    }
    updateCount();
})