import AOS from "aos";

export function aosInit() {
    AOS.init({
        easing: 'ease-in-out',
        once: false,
        offset: 500
    });
}