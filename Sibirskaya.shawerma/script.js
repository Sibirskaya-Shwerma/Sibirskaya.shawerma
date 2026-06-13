document.addEventListener('DOMContentLoaded', () => {
    const starContainer = document.getElementById('star-rating');
    const stars = starContainer.querySelectorAll('span');
    let savedRating = 0;

    stars.forEach((star, index) => {
        star.addEventListener('mouseover', () => renderStars(index));
        star.addEventListener('mouseout', () => renderStars(savedRating - 1));
        star.addEventListener('click', () => {
            savedRating = index + 1;
            renderStars(index);
        });
    });

    function renderStars(activeIndex) {
        stars.forEach((star, idx) => {
            if (idx <= activeIndex) {
                star.textContent = '★';
                star.classList.add('gold-star');
            } else {
                star.textContent = '☆';
                star.classList.remove('gold-star');
            }
        });
    }

    const reviewForm = document.getElementById('js-review-form');
    const reviewsContainer = document.getElementById('reviews-container');

    reviewForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const nameField = document.getElementById('user-name').value;
        const commentField = document.getElementById('user-comment').value;

        if (savedRating === 0) {
            alert('Пожалуйста, выберите оценку звёздами!');
            return;
        }

        const goldStarsStr = '★'.repeat(savedRating) + '☆'.repeat(5 - savedRating);
        const formattedDate = new Date().toLocaleDateString('ru-RU', { year: 'numeric', month: 'long', day: 'numeric' });

        const newReviewBlock = document.createElement('div');
        newReviewBlock.className = 'review-item';
        newReviewBlock.style.borderLeft = '3px solid #e58e00';
        
        newReviewBlock.innerHTML = `
            <span class="quote-mark">“</span>
            <div class="rev-row">
                <span class="rev-user">${nameField}</span>
                <span class="rev-stars-view">${goldStarsStr}</span>
            </div>
            <span class="rev-date">${formattedDate}</span>
            <p class="rev-comment">${commentField}</p>
        `;

        reviewsContainer.prepend(newReviewBlock);
        reviewForm.reset();
        savedRating = 0;
        renderStars(-1);
    });
});

