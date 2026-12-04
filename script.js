// Wedding invitation page - ready for any future interactivity
// (countdown, RSVP form, Google Maps link, etc.)

document.addEventListener('DOMContentLoaded', () => {
    console.log('Haniya & Arsh Wedding Invitation loaded.');
    // Example: Make contact numbers clickable on mobile
    const contacts = document.querySelectorAll('.contact-item');
    contacts.forEach(item => {
        const text = item.textContent;
        const phoneMatch = text.match(/(\d{4}-\d{7}|\d{11})/);
        if (phoneMatch) {
            const phone = phoneMatch[0].replace(/-/g, '');
            item.style.cursor = 'pointer';
            item.title = 'Tap to call';
            item.addEventListener('click', () => {
                window.location.href = `tel:${phone}`;
            });
        }
    });
});
