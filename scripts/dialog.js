const saveButton = document.querySelector('#save-button');
const memoryDialog = document.querySelector('#memory-dialog');
const closeButton = document.querySelector('#dialog-close');

saveButton.addEventListener('click', () => memoryDialog.showModal());
closeButton.addEventListener('click', () => memoryDialog.close());
