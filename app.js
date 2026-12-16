const submitButton = document.getElementById('submit-btn');
const inputEl = document.getElementById('userInput');
const ulEl = document.querySelector('.list-item-main-div ul');
const listItemMainDiv = document.querySelector('.list-item-main-div');
let taskNum = 1;
function inputLength() {
    return inputEl.value.trim().length;
    
}
function createListElement(){
    let newliEl = document.createElement('li');
    let newliElTextSpan = document.createElement('span');
    let currentTaskNumber = taskNum;
    newliElTextSpan.appendChild(document.createTextNode(`${taskNum++}. ${inputEl.value.charAt(0).toUpperCase() + inputEl.value.slice(1)}`));
    newliEl.appendChild(newliElTextSpan);
    ulEl.appendChild(newliEl);
    console.log(ulEl);
    listItemMainDiv.style.display = 'block';
    inputEl.value = '';
    newliEl.addEventListener('click',crossOutTask);
    function crossOutTask(){
        newliEl.classList.toggle('task-done');
    }
    const editBtn = document.createElement('button');
    editBtn.innerText = 'Edit';
    editBtn.classList.add('edit-btn');
    newliEl.appendChild(editBtn);
    editBtn.addEventListener('click', function(event) {
    event.stopPropagation();

    const span = newliEl.querySelector('span');
    const oldText = span.innerText.replace(/^\d+\.\s*/, '');

    inputEl.value = oldText;

    inputEl.dataset.editing = 'true';
    inputEl.dataset.taskNumber = currentTaskNumber;

    inputEl.focus();
});
    const closeBtn = document.createElement('button');
    closeBtn.appendChild(document.createTextNode('X'));
    newliEl.appendChild(closeBtn);
    closeBtn.addEventListener('click',deleteListItem);
    function deleteListItem(event){
        event.stopPropagation();
        newliEl.remove();
        updateTaskNumbers();
    }
}
function updateTaskNumbers() {
    const allTasks = ulEl.querySelectorAll('li');

    allTasks.forEach((task, index) => {
        const span = task.querySelector('span');
        span.innerText = `${index + 1}. ${span.innerText.replace(/^\d+\.\s*/, '')}`;
    });

    taskNum = allTasks.length + 1;

    if (allTasks.length === 0) {
        listItemMainDiv.style.display = 'none';
    }
}
function addListAfterClick(){
    if (inputLength() > 0) {
    if (inputEl.dataset.editing === 'true') {
        const taskNumber = inputEl.dataset.taskNumber;
        const allTasks = ulEl.querySelectorAll('li');

        allTasks.forEach(task => {
            const span = task.querySelector('span');

            if (span.innerText.startsWith(taskNumber + '.')) {
                span.innerText = `${taskNumber}. ${inputEl.value.charAt(0).toUpperCase() + inputEl.value.slice(1)}`;
            }
        });

        delete inputEl.dataset.editing;
        delete inputEl.dataset.taskNumber;
        inputEl.value = '';
    } else {
        createListElement();
    }
}
}
function addListAfterKeypress(event){
    if (event.key === 'Enter') {
    addListAfterClick();
}

}
submitButton.addEventListener('click',addListAfterClick);
inputEl.addEventListener('keypress',addListAfterKeypress);