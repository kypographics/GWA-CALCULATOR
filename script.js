document.addEventListener('DOMContentLoaded', () => {
  
    const calculateBtn = document.getElementById('calculate-btn');
    const clearBtn = document.getElementById('clear-btn');
    const resultCard = document.getElementById('result-card');
    const finalGradeVal = document.getElementById('final-grade-val');
    const statusBadge = document.getElementById('status-badge'); // New element

  
    const inputs = {
        prelims: document.getElementById('prelims'),
        midterms: document.getElementById('midterms'),
        prefinals: document.getElementById('prefinals'),
        finals: document.getElementById('finals')
    };

    
    calculateBtn.addEventListener('click', () => {
     
        const prelimGrade = parseFloat(inputs.prelims.value);
        const midtermGrade = parseFloat(inputs.midterms.value);
        const prefinalGrade = parseFloat(inputs.prefinals.value);
        const finalGrade = parseFloat(inputs.finals.value);

     
        if (isNaN(prelimGrade) || isNaN(midtermGrade) || isNaN(prefinalGrade) || isNaN(finalGrade)) {
            alert('Please enter a valid grade for all four periods.');
            return;
        }

      
        const computedGWA = (prelimGrade * 0.20) + 
                            (midtermGrade * 0.20) + 
                            (prefinalGrade * 0.20) + 
                            (finalGrade * 0.40);

     
        finalGradeVal.textContent = computedGWA.toFixed(2);

     
        if (computedGWA >= 59.50) {
            statusBadge.textContent = "Passed";
            statusBadge.className = "status-badge status-pass";
        } else {
            statusBadge.textContent = "Failed";
            statusBadge.className = "status-badge status-fail";
        }

       
        resultCard.classList.add('active');
    });

   
    clearBtn.addEventListener('click', () => {
        inputs.prelims.value = '';
        inputs.midterms.value = '';
        inputs.prefinals.value = '';
        inputs.finals.value = '';
        resultCard.classList.remove('active');
        statusBadge.className = ""; 
    });
});