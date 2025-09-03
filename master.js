/* =========================
   Lenis
========================= */
const lenis = new Lenis();
lenis.on('scroll', () => {});
function raf(t){ lenis.raf(t); requestAnimationFrame(raf); }
requestAnimationFrame(raf);


/* =========================
   jQuery showMoreItems (존재할 때만)
========================= */
if (window.jQuery && typeof $.fn.showMoreItems === 'function' && $('.main-content5-list').length) {
  $('.main-content5-list').showMoreItems({
    startNum:3, afterNum:5, original:true,
    moreText:'더보기', backMoreText:'접기',
    responsive:[{ breakpoint:1200, settings:{ startNum:2, afterNum:6 } }]
  });
}


/* =========================
   GSAP / ScrollTrigger (안전 래퍼)
========================= */
gsap.registerPlugin(ScrollTrigger);

// trigger 셀렉터가 존재할 때만 timeline 생성
const tlIf = (triggerSel, stOpts = {}, build) => {
  const triggerEl = document.querySelector(triggerSel);
  if (!triggerEl) return null; // 섹션이 없으면 스킵
  const opts = { trigger: triggerEl, ...stOpts };
  const tl = gsap.timeline({ scrollTrigger: opts });
  if (typeof build === 'function') build(tl, triggerEl);
  return tl;
};

// toggleClass 대상도 실제 엘리먼스로 전달 (없으면 생략)
const tc = (sel, className) => {
  const el = document.querySelector(sel);
  return el ? { targets: el, className } : undefined;
};

/* ---- MAIN ---- */
// content4 (없어도 스킵)
tlIf('.main-content4-wrapper', { start:"0% 50%", end:"+=2000", toggleClass: tc('.main-con4-wrapper','line-top') });
tlIf('.main-content4-wrapper', { start:"0% 50%", end:"+=2000", toggleClass: tc('.main-con4-wrapper','line-right') });

// content5
tlIf('.main-content5-wrapper', { start:"-50% 50%", end:"+=6000", toggleClass: tc('.main-content5-wrapper','line-top') });
// content2
tlIf('.main-content2-wrapper', { start:"0 30%", end:"+=2000", toggleClass: tc('.main-content2-wrapper','line-top') });
// content3
tlIf('.main-content3-wrapper', { start:"0 30%", end:"+=2000", toggleClass: tc('.main-content3-wrapper','line-top') });

/* ---- ROOM ---- */
tlIf('.section2', { start:"-50% 50%", end:"+=6000", toggleClass: tc('.section2 .line-stroke','line-top') });
tlIf('.section3', { start:"-50% 50%", end:"+=6000", toggleClass: tc('.section3 .line-stroke','line-top') });
tlIf('.section4', { start:"-50% 50%", end:"+=6000", toggleClass: tc('.section4 .line-stroke','line-top') });

// circle-section + fromTo는 대상이 있을 때만
tlIf('.circle-section', { start:"-50% 50%", end:"+=6000", toggleClass: tc('.circle-section','line-top') }, (tl)=>{
  const circle = document.querySelector('.room-content-circle-wrapper');
  if (circle) tl.fromTo(circle, {opacity:0}, {opacity:1, duration:1}, 0);
});

// 데스크톱 전용 room-cont01
if (matchMedia("(min-width: 768px)").matches) {
  tlIf('.room-cont01-wrapper', { start:"-20% top", end:"+=6000", toggleClass: tc('.room-cont01-wrapper','on') });
}

/* ---- FACILITY ---- */
tlIf('.facility-explain-section', { start:"40% 50%", end:"+=6000",
  toggleClass: tc('.facility-explain-section .line-stroke','line-top') });

tlIf('.facility-cont02-wrapper', { start:"top 50%", end:"+=9000",
  toggleClass: tc('.facility-cont02-wrapper.line-stroke','line-top') });

/* =========================
   일반 JS (존재할 때만 바인딩)
========================= */
const wrap = document.querySelector('#wrap');
const conWrapper = document.querySelector('.main-con4-wrapper');
const moreContent = document.querySelector('.con3-image-inner');
const content = document.querySelector('.contents');
const con3Image2 = document.querySelector('.con3-image2');
const con3ImageWrapper = document.querySelector('.main-con3-image-wrapper-inner');
const roomInfoBtn = document.querySelector('.room_info_modal');
const roomCircle = document.querySelector('.room-previe-btn'); // 클래스명 확인

// 메인 페이지 전용
if (wrap?.classList.contains('main')) {

  // content4 상호작용 (섹션이 있을 때만)
  if (conWrapper) {
    const con4Handler = (e) => {
      const t = e.target;
      if (t.classList.contains('main-con4-image-wrapper')) {
        t.parentNode.parentNode.classList.add('open');
      }
      if (t.classList.contains('main-con4-typo')) {
        t.parentNode.parentNode.parentNode.classList.remove('open');
      }
      if (t.classList.contains('main-con4-image')) {
        t.parentNode.parentNode.parentNode.classList.add('open');
      }
    };
    const con4OutHandler = () => conWrapper.classList.remove('open');
    conWrapper.addEventListener('mouseover', con4Handler);
    conWrapper.addEventListener('mouseleave', con4OutHandler);
  }

  // content3 미디어별 상호작용
  if (matchMedia('(min-width: 768px)').matches) {
    if (moreContent && con3ImageWrapper) {
      moreContent.addEventListener('mouseover', () => con3ImageWrapper.classList.add('open'));
      moreContent.addEventListener('mouseleave', () => con3ImageWrapper.classList.remove('open'));
    }
  } else {
    if (con3Image2 && con3ImageWrapper) {
      con3Image2.addEventListener('click', () => con3ImageWrapper.classList.add('open'));
    }
  }
}

// 룸 페이지 전용
if (content?.classList.contains('room')) {
  if (roomInfoBtn) {
    roomInfoBtn.addEventListener('click', (e) => {
      const t = e.target;
      if (t.closest('.room_info_btn_wrapper')) {
        t.parentNode.parentNode.parentNode.classList.toggle('on');
      }
      if (t.closest('.close_btn')) {
        roomInfoBtn.classList.remove('on');
      }
    });
  }

  if (roomCircle) {
    roomCircle.addEventListener('mouseover', (e) => {
      e.target.parentNode.parentNode.classList.add('on');
    });
    roomCircle.addEventListener('mouseleave', (e) => {
      // 점(.) 없이 클래스명만!
      if (!e.target.classList.contains('room-previe-btn')) {
        roomCircle.classList.remove('on');
      }
    });
  }
}

/* =========================
   IntersectionObserver
========================= */
(() => {
  const targets = document.querySelectorAll('[data-name="inview"]');
  if (!('IntersectionObserver' in window) || !targets.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) en.target.classList.add('is-show'); });
  }, { root:null, rootMargin:"-80px 0px", threshold:0 });
  targets.forEach(t => io.observe(t));
})();