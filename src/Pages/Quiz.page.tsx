import Header from "../Components/Header.component";
import Main from "../Components/Main.componet";
import style from '../Style/Pages/Quiz.module.scss';
import Faster from '../Components/Faster.component';
import IQScore from '../Components/IQScore.component';
import Logic from '../Components/Logic.component';
import { CircularProgress, Pagination, type PaginationProps } from "@mui/material";
import { styled } from '@mui/material/styles';
import { useEffect, useLayoutEffect, useState } from "react";
import questions from '../Static/QuestionsData';
import { useNavigate } from 'react-router-dom';
import { useStepsStore } from '../Story/store';

const Quiz = () => {

    const [siblingCount, setSiblingCount] = useState<number>(1);
    const [question, setQuestion] = useState<number>(0);
    const [clickCounter, setClickCounter] = useState<number>(0);
    const [faster, setFaster] = useState<boolean>(false);
    const [iqScore, setIQScore] = useState<boolean>(false);
    const [logic, setLogic] = useState<boolean>(false);
    const [minutes, setMinutes] = useState<number>(20);
    const [seconds, setSeconds] = useState<number>(0);
    const [butResult, setButResult] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(false);
    const [counter, setCounter] = useState<number>(0);

    const navigate = useNavigate();

    const minute: number = 60000;

    const create_at: number = Date.parse(new Date().toLocaleString("en-US", { timeZone: "Europe/Moscow" }));

    const timer = create_at + 1200000;

    useEffect(() => {

        let timer_id = setInterval(() => {

            const create_at: number = Date.parse(new Date().toLocaleString("en-US", { timeZone: "Europe/Moscow" }));

            const timestamp: number = timer - create_at;

            const tim: boolean = create_at < timer;

            const min = tim ? Math.floor(timestamp / minute) : 0;
            const sec = tim ? Number(((timestamp % minute) / 1000).toFixed(0)) : 0;

            if (min == 0 && sec == 0) {

                clearInterval(timer_id);

                let count: number = 0;

                for (let i = 0; i < questions.length; i++) {

                    if (questions[i].type === 'img') {
                        if (questions[i].clickAnswer == questions[i].correctIndex) count = count + 1;
                    }

                }

                useStepsStore.getState().setResTest(105 + count);

                navigate('/analyzing')

            }

            setMinutes(min);
            setSeconds(sec)

        }, 1000);

        return () => clearInterval(timer_id);


    }, []);

    const closeModalD = () => {
        setFaster(false);
        setLogic(false);
        setIQScore(false);
    }

    useLayoutEffect(() => {
        let updateSize = () => {

            let size = window.innerWidth;

            if (size > 1000) setSiblingCount(8);

            if (size < 1000 && size > 540) setSiblingCount(2);

            if (size < 540) setSiblingCount(0);

        }

        updateSize();
        window.addEventListener('resize', updateSize);
    })

    const SuccessSlider = styled(Pagination)<PaginationProps>(() => ({

        '& .MuiPaginationItem-root': {
            background: '#f4f4f5',
            color: '#343435',
            fontSize: '12px',
            borderRadius: '12px',
        },

        '& .Mui-selected': {
            color: '#fff',
            background: '#0f766e !important',
            borderRadius: '12px'
        },

    }));

    const questionAnswer = (index: number, answer: number) => () => {
        setCounter(counter + 1);

        if (counter == 1) {
            if (typeof window.ym === 'function') {
                window.ym(101636861, 'reachGoal', '3.1_answered_first_question');
            }
        }

        if (counter == 15) {
            if (typeof window.ym === 'function') {
                window.ym(101636861, 'reachGoal', '3.2_answered_half_questions');
            }
        }

        if (counter == 28) {
            if (typeof window.ym === 'function') {
                window.ym(101636861, 'reachGoal', '3.3_answered_all_questions');
            }
        }

        if (index >= 28) {
            questions[index].clickAnswer = answer;
            setButResult(true);
            return;
        } else {

            setButResult(false);
        }

        questions[index].clickAnswer = answer;

        setQuestion(index + 1)
        setClickCounter(clickCounter + 1);

        if (clickCounter > 4 && question == 5) {
            setFaster(true);
            setIQScore(false);
            setLogic(false);
            setClickCounter(0);
        }

        if (clickCounter > 3 && question == 14) {
            setIQScore(true);
            setLogic(false);
            setFaster(false);
            setClickCounter(0);
        }

        if (clickCounter > 3 && question == 21) {
            setLogic(true);
            setFaster(false);
            setIQScore(false);
            setClickCounter(0);
        }
    }

    const pagination = (event: React.ChangeEvent<unknown>, value: number) => {
        setQuestion(value - 1);
        setButResult(false);
        console.log(event)
    }

    const MakeData = () => {

        setLoading(true);

        let count: number = 0;

        for (let i = 0; i < questions.length; i++) {

            if (questions[i].type === 'img') {
                if (questions[i].clickAnswer == questions[i].correctIndex) count = count + 1;
            }

        }

        useStepsStore.getState().setResTest(105 + count);

        setTimeout(() => navigate('/analyzing'), 2000);
    }

    useEffect(() => {
        useStepsStore.getState().setResTest(0);
        useStepsStore.getState().setFullName('');
        useStepsStore.getState().setEmeil('');

    }, []);

    return (
        <>
            <Header showMenu={false} time={true} size={true} minutes={minutes} seconds={seconds} />

            <Main>
                <div className={style['Quiz']}>
                    <div className={style['Quiz_line']}>
                        <div className={style['Quiz_line_active']} style={{ width: `${(100 / 28) * question + 1}%` }}></div>
                    </div>
                    <div className={style['Quiz_wrap']}>

                        {faster ? <Faster onClick={closeModalD} /> : <></>}
                        {logic ? <Logic onClick={closeModalD} /> : <></>}
                        {iqScore ? <IQScore onClick={closeModalD} /> : <></>}

                        {!logic && !faster && !iqScore ? <>
                            <div className={style['Quiz_wrap_questions']}>
                                {questions[question].type === 'txt' ? <div className={style['Quiz_wrap_questions_txt']}>
                                    <div className={style['Quiz_wrap_questions_txt_title']}>{questions[question].main_title}</div>

                                    <div className={style['Quiz_wrap_questions_txt_quez']}>

                                        {questions[question].answers.map((q, s) => <button
                                            onClick={questionAnswer(question, q.answer)}
                                            style={q.background.length ? { background: q.background } : {}}
                                        >{q.title} {s + 1 == questions[question].clickAnswer ?
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 13"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.333" d="m1.31 6.8 4.95 4.95 9.899-9.9"></path></svg> : <></>}</button>)}

                                    </div>
                                </div> : <div className={style['Quiz_wrap_questions_img']}>

                                    <div className={style['Quiz_wrap_questions_img_main']}>
                                        <img src={questions[question].img} />
                                    </div>

                                    <div className={style['Quiz_wrap_questions_img_quest']}>
                                        <div className={style['Quiz_wrap_questions_img_quest_title']}>Choose your answer:</div>

                                        <div className={style['Quiz_wrap_questions_img_quest_qt']}>

                                            {questions[question].answers.map((q, i) =>
                                                <button
                                                    style={questions[question].clickAnswer == i + 1 ? { background: '#dbeafe' } : {}}
                                                    onClick={questionAnswer(question, q.answer)}
                                                >
                                                    <img src={q.img} />
                                                </button>)}
                                        </div>
                                    </div>

                                </div>}

                            </div>

                            {butResult ? <div className={style['Quiz_wrap_but']}>

                                <button onClick={MakeData}>
                                    {loading ? <><CircularProgress size="30px" color="inherit" /> &nbsp;</> : <></>} Get My Results
                                </button>

                                <p>Do you want to confirm your answers? You will not be able to edit them after validation.</p>

                            </div> : <></>}

                            <div className={style['Quiz_wrap_pagination']}>
                                <div className={style['Quiz_wrap_pagination_cont']}>

                                    <SuccessSlider count={29} defaultPage={question + 1} siblingCount={siblingCount} onChange={pagination} />

                                </div>
                            </div></> : <></>}

                    </div>

                </div>

            </Main>

        </>
    );
}

export default Quiz;