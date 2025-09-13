const questions = [

    {
        type: 'txt',
        main_title: 'I like to solve complex problems',
        answers: [
            { answer: 1, title: 'Strongly agree', background: '#d0e8d8', img: '' },
            { answer: 2, title: 'Agree', background: '#e8f5ec', img: '' },
            { answer: 3, title: 'Neutral', background: '#fdf5d8', img: '' },
            { answer: 4, title: 'Disagree', background: '#f8e6e6', img: '' },
            { answer: 5, title: 'Strongly disagree', background: '#f5d6d6', img: '' }
        ],
        correctIndex: 1,
        clickAnswer: 0
    },
    {
        type: 'txt',
        main_title: 'I prefer learning through hands-on experience',
        img: '',
        answers: [
            { answer: 1, title: 'Strongly agree', background: '#d0e8d8', img: '' },
            { answer: 2, title: 'Agree', background: '#e8f5ec', img: '' },
            { answer: 3, title: 'Neutral', background: '#fdf5d8', img: '' },
            { answer: 4, title: 'Disagree', background: '#f8e6e6', img: '' },
            { answer: 5, title: 'Strongly disagree', background: '#f5d6d6', img: '' }
        ],
        correctIndex: 1,
        clickAnswer: 0
    },
    {
        type: 'img',
        img: '/public/img/q_1_main.svg',
        answers: [
            { answer: 1, img: '/public/img/q_1_1.svg', title: '', background: '' },
            { answer: 2, img: '/public/img/q_1_2.svg', title: '', background: '' },
            { answer: 3, img: '/public/img/q_1_3.svg', title: '', background: '' },
            { answer: 4, img: '/public/img/q_1_4.svg', title: '', background: '' },
            { answer: 5, img: '/public/img/q_1_5.svg', title: '', background: '' },
            { answer: 6, img: '/public/img/q_1_6.svg', title: '', background: '' },
        ],
        correctIndex: 1,
        clickAnswer: 0
    },
     {
        type: 'img',
        img: '/public/img/q_2_main.svg',
        answers: [
            { answer: 1, img: '/public/img/q_2_1.svg', title: '', background: '' },
            { answer: 2, img: '/public/img/q_2_2.svg', title: '', background: '' },
            { answer: 3, img: '/public/img/q_2_3.svg', title: '', background: '' },
            { answer: 4, img: '/public/img/q_2_4.svg', title: '', background: '' },
            { answer: 5, img: '/public/img/q_2_5.svg', title: '', background: '' },
            { answer: 6, img: '/public/img/q_2_6.svg', title: '', background: '' },
        ],
        correctIndex: 6,
        clickAnswer: 0
    },
    {
        type: 'img',
        img: '/public/img/q_5_main.svg',
        answers: [
            { answer: 1, img: '/public/img/q_5_1.svg', title: '', background: '' },
            { answer: 2, img: '/public/img/q_5_2.svg', title: '', background: '' },
            { answer: 3, img: '/public/img/q_5_3.svg', title: '', background: '' },
            { answer: 4, img: '/public/img/q_5_4.svg', title: '', background: '' },
            { answer: 5, img: '/public/img/q_5_5.svg', title: '', background: '' },
            { answer: 6, img: '/public/img/q_5_6.svg', title: '', background: '' },
        ],
        correctIndex: 2,
        clickAnswer: 0
    },
    {
        type: 'img',
        img: '/public/img/q_6_main.svg',
        answers: [
            { answer: 1, img: '/public/img/q_6_1.svg', title: '', background: '' },
            { answer: 2, img: '/public/img/q_6_2.svg', title: '', background: '' },
            { answer: 3, img: '/public/img/q_6_3.svg', title: '', background: '' },
            { answer: 4, img: '/public/img/q_6_4.svg', title: '', background: '' },
            { answer: 5, img: '/public/img/q_6_5.svg', title: '', background: '' },
            { answer: 6, img: '/public/img/q_6_6.svg', title: '', background: '' },
        ],
        correctIndex: 1,
        clickAnswer: 0
    },
    {
        type: 'img',
        img: '/public/img/q_7_main.svg',
        answers: [
            { answer: 1, img: '/public/img/q_7_1.svg', title: '', background: '' },
            { answer: 2, img: '/public/img/q_7_2.svg', title: '', background: '' },
            { answer: 3, img: '/public/img/q_7_3.svg', title: '', background: '' },
            { answer: 4, img: '/public/img/q_7_4.svg', title: '', background: '' },
            { answer: 5, img: '/public/img/q_7_5.svg', title: '', background: '' },
            { answer: 6, img: '/public/img/q_7_6.svg', title: '', background: '' },
        ],
        correctIndex: 3,
        clickAnswer: 0
    },
    {
        type: 'img',
        img: '/public/img/q_8_main.svg',
        answers: [
            { answer: 1, img: '/public/img/q_8_1.svg', title: '', background: '' },
            { answer: 2, img: '/public/img/q_8_2.svg', title: '', background: '' },
            { answer: 3, img: '/public/img/q_8_3.svg', title: '', background: '' },
            { answer: 4, img: '/public/img/q_8_4.svg', title: '', background: '' },
            { answer: 5, img: '/public/img/q_8_5.svg', title: '', background: '' },
            { answer: 6, img: '/public/img/q_8_6.svg', title: '', background: '' },
        ],
        correctIndex: 1,
        clickAnswer: 0
    },
    {
        type: 'img',
        img: '/public/img/q_9_main.svg',
        answers: [
            { answer: 1, img: '/public/img/q_9_1.svg', title: '', background: '' },
            { answer: 2, img: '/public/img/q_9_2.svg', title: '', background: '' },
            { answer: 3, img: '/public/img/q_9_3.svg', title: '', background: '' },
            { answer: 4, img: '/public/img/q_9_4.svg', title: '', background: '' },
            { answer: 5, img: '/public/img/q_9_5.svg', title: '', background: '' },
            { answer: 6, img: '/public/img/q_9_6.svg', title: '', background: '' },
        ],
        correctIndex: 6,
        clickAnswer: 0
    },

    {
        type: 'img',
        img: '/public/img/q_10_main.svg',
        answers: [
            { answer: 1, img: '/public/img/q_10_1.svg', title: '', background: '' },
            { answer: 2, img: '/public/img/q_10_2.svg', title: '', background: '' },
            { answer: 3, img: '/public/img/q_10_3.svg', title: '', background: '' },
            { answer: 4, img: '/public/img/q_10_4.svg', title: '', background: '' },
            { answer: 5, img: '/public/img/q_10_5.svg', title: '', background: '' },
            { answer: 6, img: '/public/img/q_10_6.svg', title: '', background: '' },
        ],
        correctIndex: 6,
        clickAnswer: 0
    },
    {
        type: 'img',
        img: '/public/img/q_11_main.svg',
        answers: [
            { answer: 1, img: '/public/img/q_11_1.svg', title: '', background: '' },
            { answer: 2, img: '/public/img/q_11_2.svg', title: '', background: '' },
            { answer: 3, img: '/public/img/q_11_3.svg', title: '', background: '' },
            { answer: 4, img: '/public/img/q_11_4.svg', title: '', background: '' },
            { answer: 5, img: '/public/img/q_11_5.svg', title: '', background: '' },
            { answer: 6, img: '/public/img/q_11_6.svg', title: '', background: '' },
        ],
        correctIndex: 5,
        clickAnswer: 0
    },
    {
        type: 'img',
        img: '/public/img/q_12_main.svg',
        answers: [
            { answer: 1, img: '/public/img/q_12_1.svg', title: '', background: '' },
            { answer: 2, img: '/public/img/q_12_2.svg', title: '', background: '' },
            { answer: 3, img: '/public/img/q_12_3.svg', title: '', background: '' },
            { answer: 4, img: '/public/img/q_12_4.svg', title: '', background: '' },
            { answer: 5, img: '/public/img/q_12_5.svg', title: '', background: '' },
            { answer: 6, img: '/public/img/q_12_6.svg', title: '', background: '' },
        ],
        correctIndex: 6,
        clickAnswer: 0
    },
    {
        type: 'img',
        img: '/public/img/q_13_main.svg',
        answers: [
            { answer: 1, img: '/public/img/q_13_1.svg', title: '', background: '' },
            { answer: 2, img: '/public/img/q_13_2.svg', title: '', background: '' },
            { answer: 3, img: '/public/img/q_13_3.svg', title: '', background: '' },
            { answer: 4, img: '/public/img/q_13_4.svg', title: '', background: '' },
            { answer: 5, img: '/public/img/q_13_5.svg', title: '', background: '' },
            { answer: 6, img: '/public/img/q_13_6.svg', title: '', background: '' },
        ],
        correctIndex: 5,
        clickAnswer: 0
    },
    {
        type: 'img',
        img: '/public/img/q_14_main.svg',
        answers: [
            { answer: 1, img: '/public/img/q_14_1.svg', title: '', background: '' },
            { answer: 2, img: '/public/img/q_14_2.svg', title: '', background: '' },
            { answer: 3, img: '/public/img/q_14_3.svg', title: '', background: '' },
            { answer: 4, img: '/public/img/q_14_4.svg', title: '', background: '' },
            { answer: 5, img: '/public/img/q_14_5.svg', title: '', background: '' },
            { answer: 6, img: '/public/img/q_14_6.svg', title: '', background: '' },
        ],
        correctIndex: 1,
        clickAnswer: 0
    },
    {
        type: 'img',
        img: '/public/img/q_15_main.svg',
        answers: [
            { answer: 1, img: '/public/img/q_15_1.svg', title: '', background: '' },
            { answer: 2, img: '/public/img/q_15_2.svg', title: '', background: '' },
            { answer: 3, img: '/public/img/q_15_3.svg', title: '', background: '' },
            { answer: 4, img: '/public/img/q_15_4.svg', title: '', background: '' },
            { answer: 5, img: '/public/img/q_15_5.svg', title: '', background: '' },
            { answer: 6, img: '/public/img/q_15_6.svg', title: '', background: '' },
        ],
        correctIndex: 5,
        clickAnswer: 0
    },
    {
        type: 'img',
        img: '/public/img/q_16_main.svg',
        answers: [
            { answer: 1, img: '/public/img/q_16_1.svg', title: '', background: '' },
            { answer: 2, img: '/public/img/q_16_2.svg', title: '', background: '' },
            { answer: 3, img: '/public/img/q_16_3.svg', title: '', background: '' },
            { answer: 4, img: '/public/img/q_16_4.svg', title: '', background: '' },
            { answer: 5, img: '/public/img/q_16_5.svg', title: '', background: '' },
            { answer: 6, img: '/public/img/q_16_6.svg', title: '', background: '' },
        ],
        correctIndex: 3,
        clickAnswer: 0
    },
    {
        type: 'img',
        img: '/public/img/q_17_main.svg',
        answers: [
            { answer: 1, img: '/public/img/q_17_1.svg', title: '', background: '' },
            { answer: 2, img: '/public/img/q_17_2.svg', title: '', background: '' },
            { answer: 3, img: '/public/img/q_17_3.svg', title: '', background: '' },
            { answer: 4, img: '/public/img/q_17_4.svg', title: '', background: '' },
            { answer: 5, img: '/public/img/q_17_5.svg', title: '', background: '' },
            { answer: 6, img: '/public/img/q_17_6.svg', title: '', background: '' },
        ],
        correctIndex: 6,
        clickAnswer: 0
    },
    {
        type: 'img',
        img: '/public/img/q_18_main.svg',
        answers: [
            { answer: 1, img: '/public/img/q_18_1.svg', title: '', background: '' },
            { answer: 2, img: '/public/img/q_18_2.svg', title: '', background: '' },
            { answer: 3, img: '/public/img/q_18_3.svg', title: '', background: '' },
            { answer: 4, img: '/public/img/q_18_4.svg', title: '', background: '' },
            { answer: 5, img: '/public/img/q_18_5.svg', title: '', background: '' },
            { answer: 6, img: '/public/img/q_18_6.svg', title: '', background: '' },
        ],
        correctIndex: 1,
        clickAnswer: 0
    },
    {
        type: 'img',
        img: '/public/img/q_19_main.svg',
        answers: [
            { answer: 1, img: '/public/img/q_19_1.svg', title: '', background: '' },
            { answer: 2, img: '/public/img/q_19_2.svg', title: '', background: '' },
            { answer: 3, img: '/public/img/q_19_3.svg', title: '', background: '' },
            { answer: 4, img: '/public/img/q_19_4.svg', title: '', background: '' },
            { answer: 5, img: '/public/img/q_19_5.svg', title: '', background: '' },
            { answer: 6, img: '/public/img/q_19_6.svg', title: '', background: '' },
        ],
        correctIndex: 6,
        clickAnswer: 0
    },
    {
        type: 'img',
        img: '/public/img/q_20_main.svg',
        answers: [
            { answer: 1, img: '/public/img/q_20_1.svg', title: '', background: '' },
            { answer: 2, img: '/public/img/q_20_2.svg', title: '', background: '' },
            { answer: 3, img: '/public/img/q_20_3.svg', title: '', background: '' },
            { answer: 4, img: '/public/img/q_20_4.svg', title: '', background: '' },
            { answer: 5, img: '/public/img/q_20_5.svg', title: '', background: '' },
            { answer: 6, img: '/public/img/q_20_6.svg', title: '', background: '' },
        ],
        correctIndex: 4,
        clickAnswer: 0
    },
    {
        type: 'img',
        img: '/public/img/q_21_main.svg',
        answers: [
            { answer: 1, img: '/public/img/q_21_1.svg', title: '', background: '' },
            { answer: 2, img: '/public/img/q_21_2.svg', title: '', background: '' },
            { answer: 3, img: '/public/img/q_21_3.svg', title: '', background: '' },
            { answer: 4, img: '/public/img/q_21_4.svg', title: '', background: '' },
            { answer: 5, img: '/public/img/q_21_5.svg', title: '', background: '' },
            { answer: 6, img: '/public/img/q_21_6.svg', title: '', background: '' },
        ],
        correctIndex: 6,
        clickAnswer: 0
    },
    {
        type: 'img',
        img: '/public/img/q_22_main.svg',
        answers: [
            { answer: 1, img: '/public/img/q_22_1.svg', title: '', background: '' },
            { answer: 2, img: '/public/img/q_22_2.svg', title: '', background: '' },
            { answer: 3, img: '/public/img/q_22_3.svg', title: '', background: '' },
            { answer: 4, img: '/public/img/q_22_4.svg', title: '', background: '' },
            { answer: 5, img: '/public/img/q_22_5.svg', title: '', background: '' },
            { answer: 6, img: '/public/img/q_22_6.svg', title: '', background: '' },
        ],
        correctIndex: 6,
        clickAnswer: 0
    },
    {
        type: 'img',
        img: '/public/img/q_23_main.svg',
        answers: [
            { answer: 1, img: '/public/img/q_23_1.svg', title: '', background: '' },
            { answer: 2, img: '/public/img/q_23_2.svg', title: '', background: '' },
            { answer: 3, img: '/public/img/q_23_3.svg', title: '', background: '' },
            { answer: 4, img: '/public/img/q_23_4.svg', title: '', background: '' },
            { answer: 5, img: '/public/img/q_23_5.svg', title: '', background: '' },
            { answer: 6, img: '/public/img/q_23_6.svg', title: '', background: '' },
        ],
        correctIndex: 4,
        clickAnswer: 0
    },
    {
        type: 'img',
        img: '/public/img/q_24_main.svg',
        answers: [
            { answer: 1, img: '/public/img/q_24_1.svg', title: '', background: '' },
            { answer: 2, img: '/public/img/q_24_2.svg', title: '', background: '' },
            { answer: 3, img: '/public/img/q_24_3.svg', title: '', background: '' },
            { answer: 4, img: '/public/img/q_24_4.svg', title: '', background: '' },
            { answer: 5, img: '/public/img/q_24_5.svg', title: '', background: '' },
            { answer: 6, img: '/public/img/q_24_6.svg', title: '', background: '' },
        ],
        correctIndex: 4,
        clickAnswer: 0
    },
    {
        type: 'img',
        img: '/public/img/q_25_main.svg',
        answers: [
            { answer: 1, img: '/public/img/q_25_1.svg', title: '', background: '' },
            { answer: 2, img: '/public/img/q_25_2.svg', title: '', background: '' },
            { answer: 3, img: '/public/img/q_25_3.svg', title: '', background: '' },
            { answer: 4, img: '/public/img/q_25_4.svg', title: '', background: '' },
            { answer: 5, img: '/public/img/q_25_5.svg', title: '', background: '' },
            { answer: 6, img: '/public/img/q_25_6.svg', title: '', background: '' },
        ],
        correctIndex: 6,
        clickAnswer: 0
    },
    {
        type: 'img',
        img: '/public/img/q_26_main.svg',
        answers: [
            { answer: 1, img: '/public/img/q_26_1.svg', title: '', background: '' },
            { answer: 2, img: '/public/img/q_26_2.svg', title: '', background: '' },
            { answer: 3, img: '/public/img/q_26_3.svg', title: '', background: '' },
            { answer: 4, img: '/public/img/q_26_4.svg', title: '', background: '' },
            { answer: 5, img: '/public/img/q_26_5.svg', title: '', background: '' },
            { answer: 6, img: '/public/img/q_26_6.svg', title: '', background: '' },
        ],
        correctIndex: 6,
        clickAnswer: 0
    },
    {
        type: 'img',
        img: '/public/img/q_27_main.svg',
        answers: [
            { answer: 1, img: '/public/img/q_27_1.svg', title: '', background: '' },
            { answer: 2, img: '/public/img/q_27_2.svg', title: '', background: '' },
            { answer: 3, img: '/public/img/q_27_3.svg', title: '', background: '' },
            { answer: 4, img: '/public/img/q_27_4.svg', title: '', background: '' },
            { answer: 5, img: '/public/img/q_27_5.svg', title: '', background: '' },
            { answer: 6, img: '/public/img/q_27_6.svg', title: '', background: '' },
        ],
        correctIndex: 4,
        clickAnswer: 0
    },
    {
        type: 'txt',
        main_title: 'I believe intelligence develops through continuous effort',
        answers: [
            { answer: 1, title: 'Strongly agree', background: '#d0e8d8', img: '' },
            { answer: 2, title: 'Agree', background: '#e8f5ec', img: '' },
            { answer: 3, title: 'Neutral', background: '#fdf5d8', img: '' },
            { answer: 4, title: 'Disagree', background: '#f8e6e6', img: '' },
            { answer: 5, title: 'Strongly disagree', background: '#f5d6d6', img: '' }
        ],
        correctIndex: 1,
        clickAnswer: 0
    },
    {
        type: 'txt',
        main_title: 'I often reflect on how I perform compared to others',
        img: '',
        answers: [
            { answer: 1, title: 'Strongly agree', background: '#d0e8d8', img: '' },
            { answer: 2, title: 'Agree', background: '#e8f5ec', img: '' },
            { answer: 3, title: 'Neutral', background: '#fdf5d8', img: '' },
            { answer: 4, title: 'Disagree', background: '#f8e6e6', img: '' },
            { answer: 5, title: 'Strongly disagree', background: '#f5d6d6', img: '' }
        ],
        correctIndex: 1,
        clickAnswer: 0
    },
]

export default questions;