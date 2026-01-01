const noteContent = document.getElementById('note-content');
const saveBtn = document.getElementById('save-btn');
const clearBtn = document.getElementById('clear-btn');

// Load saved note from local storage
const savedNote = localStorage.getItem('note');
if (savedNote) {
    noteContent.value = savedNote;
}

// Save note to local storage
saveBtn.addEventListener('click', () => {
    localStorage.setItem('note', noteContent.value);
    alert('Note saved!');
});

// Clear the note
clearBtn.addEventListener('click', () => {
    noteContent.value = '';
    localStorage.removeItem('note');
});