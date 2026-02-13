// script.js

// 1. Mock Data (Simulating a Database)
const profiles = [
    {
        name: 'Sarah',
        age: 24,
        bio: 'Travel enthusiast ✈️ Coffee lover ☕',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80'
    },
    {
        name: 'David',
        age: 28,
        bio: 'Software Engineer by day, Gamer by night 🎮',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80'
    },
    {
        name: 'Jessica',
        age: 22,
        bio: 'Art student 🎨 looking for a muse.',
        image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80'
    },
    {
        name: 'Michael',
        age: 30,
        bio: 'Chef 👨‍🍳 I make the best pasta in town.',
        image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80'
    }
];

const cardContainer = document.getElementById('card-container');
const likeBtn = document.getElementById('like-btn');
const nopeBtn = document.getElementById('nope-btn');

let currentProfileIndex = 0;

// 2. Function to Create a Card
function createCard(profile) {
    const card = document.createElement('div');
    card.classList.add('card');
    card.style.backgroundImage = `url('${profile.image}')`;
    card.style.zIndex = profiles.length - currentProfileIndex; // Stack order

    card.innerHTML = `
        <div class="card-content">
            <h2>${profile.name}, ${profile.age}</h2>
            <p>${profile.bio}</p>
        </div>
    `;
    
    return card;
}

// 3. Function to Render the Stack
function renderCards() {
    // Clear existing cards (optional, depends on logic)
    // For this simple version, we append.
    
    // We render in reverse order so the first item in array is on top visually
    // or simply just render the current one.
    // Let's render the current one and the next one to save DOM performance.
    
    cardContainer.innerHTML = `
        <div class="no-more-cards">
            <p>No more profiles nearby!</p>
            <i class="fas fa-radar"></i>
        </div>
    `;

    // Render from end to start so index 0 is on top
    for (let i = profiles.length - 1; i >= currentProfileIndex; i--) {
        const card = createCard(profiles[i]);
        cardContainer.appendChild(card);
    }
}

// 4. Handle Swipe/Click Logic
function swipe(direction) {
    const cards = document.querySelectorAll('.card');
    if (cards.length === 0) return;

    // The top card is always the last one in the DOM in this stacking context
    // But since we appended in reverse loop, the "top" visual card is the last child.
    const topCard = cards[cards.length - 1]; 

    if (direction === 'right') {
        topCard.classList.add('slide-right');
        console.log(`Liked ${profiles[currentProfileIndex].name}`);
    } else {
        topCard.classList.add('slide-left');
        console.log(`Noped ${profiles[currentProfileIndex].name}`);
    }

    // Remove card from DOM after animation completes
    setTimeout(() => {
        topCard.remove();
        currentProfileIndex++;
    }, 300); // Matches CSS transition time
}

// 5. Event Listeners
likeBtn.addEventListener('click', () => swipe('right'));
nopeBtn.addEventListener('click', () => swipe('left'));

// Initial Render
renderCards();