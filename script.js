
// Mobile menu
const btn = document.querySelector('.menu-btn');
const nav = document.getElementById('nav');

btn.addEventListener('click', () => {
    const o = nav.classList.toggle('open');

    btn.setAttribute('aria-expanded', o);
});


// Shop filter
document.querySelectorAll('.chip').forEach(c => {
    c.addEventListener('click', () => {

        document.querySelectorAll('.chip').forEach(x => {
            x.classList.remove('active');
            x.setAttribute('aria-pressed', 'false');
        });

        c.classList.add('active');
        c.setAttribute('aria-pressed', 'true');

        document.querySelectorAll('#products .card').forEach(p => {
            p.hidden = c.dataset.filter !== 'All'
                && p.dataset.cat !== c.dataset.filter;
        });
    });
});


// Gallery lightbox
const lb = document.getElementById('lightbox');

if (lb) {
    const thumbs = [...document.querySelectorAll('.thumb img')];
    let i = 0;

    const show = n => {
        i = (n + thumbs.length) % thumbs.length;

        const t = thumbs[i];

        document.getElementById('lb-img').src = t.src;
        document.getElementById('lb-img').alt = t.alt;
        document.getElementById('lb-cap').textContent = t.alt;
    };

    document.querySelectorAll('.thumb').forEach(b => {
        b.addEventListener('click', () => {
            show(+b.dataset.i);
            lb.showModal();
        });
    });

    lb.querySelector('.close').onclick = () => lb.close();

    lb.querySelector('.prev').onclick = () => show(i - 1);

    lb.querySelector('.next').onclick = () => show(i + 1);

    lb.addEventListener('click', e => {
        if (e.target === lb) {
            lb.close();
        }
    });

    document.addEventListener('keydown', e => {
        if (!lb.open) return;

        if (e.key === 'ArrowLeft') {
            show(i - 1);
        }

        if (e.key === 'ArrowRight') {
            show(i + 1);
        }
    });
}


// Contact form validation
const form = document.getElementById('contact-form');

if (form) {
    const msgs = {
        name: 'Enter your full name (at least 2 letters).',
        email: 'Enter a valid email address, like name@example.com.',
        topic: 'Choose a topic from the list.',
        message: 'Write a message of at least 10 characters.'
    };

    const check = f => {
        f.classList.add('touched');

        const e = document.getElementById(f.id + '-err');

        e.textContent = f.checkValidity() ? '' : msgs[f.id];

        f.setAttribute('aria-invalid', !f.checkValidity());

        return f.checkValidity();
    };

    form.querySelectorAll('input, select, textarea').forEach(f => {
        f.addEventListener('blur', () => check(f));
    });

    form.addEventListener('submit', ev => {
        ev.preventDefault();

        const ok = [...form.elements]
            .filter(f => f.id)
            .map(check)
            .every(Boolean);

        const s = document.getElementById('form-status');

        if (ok) {
            s.className = 'ok';

            s.textContent = 'Thanks '
                + form.name.value.split(' ')[0]
                + ', your message is sent. We will reply within one business day.';

            form.reset();

            form.querySelectorAll('.touched').forEach(f => {
                f.classList.remove('touched');
            });

        } else {
            s.className = '';
            s.textContent = '';

            form.querySelector(':invalid').focus();
        }
    });
}
