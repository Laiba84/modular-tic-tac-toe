
export const initializeAPIDataView = async (rootElement: HTMLElement) => {
    const apiContainer = document.createElement('div');
    apiContainer.className = 'api-data-view';
    apiContainer.innerHTML = '<h2>Loading Fun Fact...</h2>';
    rootElement.append(apiContainer);

    try {
        const response = await fetch('https://numbersapi.com/random/math?json');
        if (!response.ok) throw new Error('Network error');
        const data = await response.json();
        
        apiContainer.innerHTML = `
            <h2>Fun Fact (API requirement)</h2>
            <p style="margin: 15px 0;">${data.text}</p>
            <button id="new-fact-btn">Get New Fact</button>
        `;

        // Knapp för att hämta ny fakta
        document.getElementById('new-fact-btn')?.addEventListener('click', () => {
            rootElement.innerHTML = '';
            initializeAPIDataView(rootElement);
        });

    } catch (error) {
        apiContainer.innerHTML = `
            <h2>Error</h2>
            <p>Could not load fact. Try again!</p>
        `;
    }
};