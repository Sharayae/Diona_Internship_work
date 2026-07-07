// Submit Form
function submitForm() {
    const checkbox1 = document.querySelectorAll('.declaration-box input[type="checkbox"]')[0];
    const checkbox2 = document.querySelectorAll('.declaration-box input[type="checkbox"]')[1];
    
    if (checkbox1.checked && checkbox2.checked) {
        alert('Form submitted successfully!');
    } else {
        alert('Please check both declaration checkboxes before submitting.');
    }
}

// Reset Form
function resetForm() {
    if (confirm('Are you sure you want to reset the form?')) {
        // Reset all inputs
        document.querySelectorAll('input[type="text"]').forEach(input => {
            input.value = '';
        });
        
        // Reset all checkboxes
        document.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
            checkbox.checked = false;
        });
        
        // Reset all textareas
        document.querySelectorAll('textarea').forEach(textarea => {
            textarea.value = '';
        });
        
        // Keep declaration checkboxes checked
        const declarationCheckboxes = document.querySelectorAll('.declaration-box input[type="checkbox"]');
        if (declarationCheckboxes.length >= 2) {
            declarationCheckboxes[0].checked = true;
            declarationCheckboxes[1].checked = true;
        }
    }
}