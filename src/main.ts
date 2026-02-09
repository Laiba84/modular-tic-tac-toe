
import './style.css';
import { initializeGameBoard } from './views/GameBoard';
import { initializeAPIDataView } from './views/APIDataView';

const root = document.getElementById('app')!;
root.innerHTML = '';

// Create navigation buttons
const nav = document.createElement('nav');
const ticTacToeBtn = document.createElement('button');
ticTacToeBtn.textContent = 'Tic-Tac-Toe';
const apiViewBtn = document.createElement('button');
apiViewBtn.textContent = 'API Fact';

nav.appendChild(ticTacToeBtn);
nav.appendChild(apiViewBtn);
root.appendChild(nav);

// Container for current view
const viewContainer = document.createElement('div');
viewContainer.id = 'view-container';
root.appendChild(viewContainer);

// Helper functions to switch views
const showGameBoard = () => {
    viewContainer.innerHTML = '';
    initializeGameBoard(viewContainer);
};

const showAPIView = () => {
    viewContainer.innerHTML = '';
    initializeAPIDataView(viewContainer);
};

// Attach event listeners
ticTacToeBtn.addEventListener('click', showGameBoard);
apiViewBtn.addEventListener('click', showAPIView);

// Start app with Tic-Tac-Toe as default
showGameBoard();
