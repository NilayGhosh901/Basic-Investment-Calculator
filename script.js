document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('investment-form');
    const resetBtn = document.getElementById('reset-btn');
    const resultsDiv = document.getElementById('results');

    // Calculate investment returns
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        calculateInvestment();
    });

    // Reset form and results
    resetBtn.addEventListener('click', function() {
        form.reset();
        resultsDiv.classList.add('hidden');
    });

    function calculateInvestment() {
        // Get input values
        const principal = parseFloat(document.getElementById('initial-amount').value) || 0;
        const monthlyContribution = parseFloat(document.getElementById('monthly-contribution').value) || 0;
        const annualRate = parseFloat(document.getElementById('interest-rate').value) || 0;
        const years = parseFloat(document.getElementById('time-period').value) || 0;
        const compoundFrequency = parseInt(document.getElementById('compound-frequency').value);

        // Validate inputs
        if (principal <= 0 || annualRate <= 0 || years <= 0) {
            alert('Please enter valid values for all required fields.');
            return;
        }

        // Calculate compound interest
        const rate = annualRate / 100;
        const n = compoundFrequency;
        const t = years;

        // Future value of initial investment
        const futureValuePrincipal = principal * Math.pow((1 + rate / n), (n * t));

        // Future value of monthly contributions (annuity formula)
        let futureValueContributions = 0;
        if (monthlyContribution > 0) {
            const monthlyRate = rate / 12;
            const totalMonths = years * 12;
            futureValueContributions = monthlyContribution * 
                (Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate * 
                (1 + monthlyRate);
        }

        // Total future value
        const futureValue = futureValuePrincipal + futureValueContributions;

        // Total invested amount
        const totalInvested = principal + (monthlyContribution * 12 * years);

        // Total returns (interest earned)
        const totalReturns = futureValue - totalInvested;

        // Return percentage
        const returnPercentage = ((totalReturns / totalInvested) * 100).toFixed(2);

        // Display results
        displayResults(futureValue, totalInvested, totalReturns, returnPercentage);
    }

    function displayResults(futureValue, totalInvested, totalReturns, returnPercentage) {
        // Format numbers with Indian currency format
        document.getElementById('future-value').textContent = formatCurrency(futureValue);
        document.getElementById('total-invested').textContent = formatCurrency(totalInvested);
        document.getElementById('total-returns').textContent = formatCurrency(totalReturns);
        document.getElementById('return-percentage').textContent = returnPercentage + '%';

        // Calculate bar widths
        const maxValue = futureValue;
        const investedWidth = (totalInvested / maxValue) * 100;
        const returnsWidth = (totalReturns / maxValue) * 100;

        // Update bar widths
        document.getElementById('invested-bar').style.width = investedWidth + '%';
        document.getElementById('returns-bar').style.width = returnsWidth + '%';

        // Show results
        resultsDiv.classList.remove('hidden');
        
        // Scroll to results
        resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function formatCurrency(amount) {
        return '₹' + amount.toLocaleString('en-IN', {
            maximumFractionDigits: 2,
            minimumFractionDigits: 2
        });
    }

    // Allow Enter key to trigger calculation
    document.querySelectorAll('input').forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                calculateInvestment();
            }
        });
    });
});
