const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');
if(toggle){ toggle.addEventListener('click', () => links.classList.toggle('show')); }

async function submitForm(formId, endpoint){
  const form = document.getElementById(formId);
  if(!form) return;
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const message = form.querySelector('.message');
    try{
      const res = await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
      const json = await res.json();
      message.textContent = json.message || 'Submitted successfully.';
      message.style.display='block';
      form.reset();
    }catch(err){
      message.textContent = 'Something went wrong. Please call or WhatsApp Glori Foods.';
      message.style.display='block';
    }
  });
}
submitForm('orderForm','https://formsubmit.co/ajax/davidtettehddt@gmail.com');
submitForm('contactForm','https://formsubmit.co/ajax/davidtettehddt@gmail.com');


function slideLeft(sliderId){
  const slider = document.getElementById(sliderId);
  if(slider){
    slider.scrollBy({
      left: -380,
      behavior: 'smooth'
    });
  }
}

function slideRight(sliderId){
  const slider = document.getElementById(sliderId);
  if(slider){
    slider.scrollBy({
      left: 380,
      behavior: 'smooth'
    });
  }
}

// Automatic testimonial slider
let testimonialIndex = 0;
const testimonials = document.querySelectorAll('.testimonial');

function showNextTestimonial(){
  if(testimonials.length === 0) return;

  testimonials[testimonialIndex].classList.remove('active');

  testimonialIndex = (testimonialIndex + 1) % testimonials.length;

  testimonials[testimonialIndex].classList.add('active');
}

setInterval(showNextTestimonial, 4000);

// Optional auto-scroll for food and offer sliders
function autoScrollSlider(sliderId){
  const slider = document.getElementById(sliderId);
  if(!slider) return;

  setInterval(() => {
    if(slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 10){
      slider.scrollTo({
        left: 0,
        behavior: 'smooth'
      });
    }else{
      slider.scrollBy({
        left: 380,
        behavior: 'smooth'
      });
    }
  }, 5000);
}

autoScrollSlider('favoritesSlider');
autoScrollSlider('offersSlider');


function autoHorizontalSlider(sliderId){
  const slider = document.getElementById(sliderId);
  if(!slider) return;

  setInterval(() => {
    if(slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 10){
      slider.scrollTo({
        left: 0,
        behavior: 'smooth'
      });
    }else{
      slider.scrollBy({
        left: slider.clientWidth,
        behavior: 'smooth'
      });
    }
  }, 4000);
}

autoHorizontalSlider('offersSlider');
autoHorizontalSlider('testimonialSlider');
