// GSAP에게 ScrollTrigger 플러그인을 사용하겠다고 등록하는 코드
gsap.registerPlugin(ScrollTrigger);

$(function () {
    //timeline 설정
    gsap.timeline({
        scrollTrigger: {
            //.con02 ul 요소를 기준으로 스크롤 위치 계산
            trigger: ".con02 ul",

            //start, end: 요소의 위치 화면의 위치
            start: "top 90%",
            //.con02 ul의 위쪽에서 20% 내려간 위치가
            // 화면 아래쪽인 100%에 도착하는 지점을 종료 위치로 지정
            end: "20% 100%",


            //스크롤을 약 2초 정도 부드럽게 따라오는 느낌
            scrub: 1,
            markers: true,
        },
    })
        //.to()는 현재 상태에서 지정한 상태까지 움직임
        .to(".con02 li:nth-child(1)", {
            y: "-400px",
            duration: 1, //애니메이션 길이 1초로 지정
            ease: "none", //일정한 속도
        }, 0.2) //타임라인 시작 후 0.2초 지점에서 애니메이션 시작
        .to(".con02 li:nth-child(2)", {
            y: "-400px",
            duration: 1,
            ease: "none",
        }, 0.4)
        .to(".con02 li:nth-child(3)", {
            y: "-400px",
            duration: 1,
            ease: "none",
        }, 0.6)
        .to(".con02 li:nth-child(4)", {
            y: "-400px",
            duration: 1,
            ease: "none",
        }, 0.8);

    //--------sec03----------
    gsap.timeline({
        scrollTrigger: {
            trigger: '.con03',
            start: 'top 100%',
            end: '100% 100%',
            scrub: 2,
            markers: true
        }
    })
    .fromTo('.con03 span.a',{y:'400%'},{y:'0'},1.2)
    .fromTo('.con03 span.b',{y:'400%'},{y:'0'},1.4)
    .fromTo('.con03 span.c',{y:'400%'},{y:'0'},1.6)
    .fromTo('.con03 span.d',{y:'400%'},{y:'0'},1.8)
    .fromTo('.con03 span.e',{y:'400%'},{y:'0'},2)

});