//Navbar Responsive
const mediaQuery = window.matchMedia('(max-width: 1080px)')
if (mediaQuery.matches) {
  //alert ('Hello mobile user');
}

function a(){
  var element = document.getElementById("pa2");
   element.classList.toggle("p2");
}


const tl = gsap.timeline({ defaults: { ease: "power1.out" } });
tl.fromTo(".ash", { opacity: 0 }, { opacity: 1, duration: 4 });


 const progressBars = document.querySelectorAll('.skills .progress-bar');

  function startSkillAnimations() {
    progressBars.forEach(bar => {
      bar.style.animation = "skill 1s linear forwards";
    });
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        startSkillAnimations();
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.5
  });

  observer.observe(document.querySelector('.skills'));