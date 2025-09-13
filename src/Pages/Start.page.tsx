import { Link } from "react-router-dom";
import Header from "../Components/Header.component";
import Main from "../Components/Main.componet";
import style from '../Style/Pages/Start.module.scss';
import { useEffect } from "react";


const Start = () => {
    useEffect(() => {
        if (typeof window.ym === 'function') {
            window.ym(101636861, 'reachGoal', '1_Start_Test');
        }
    }, []);
    return (
        <>
            <Header showMenu={false} time={false} minutes={0} seconds={0} />
            <Main background={true} hv={true}>
                <div className={style['Start']}>
                    <div className={style['Start_wrap']}>
                        <div className={style['Start_wrap_cont']}>
                            <div className={style['Start_wrap_cont_hed']}>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" data-sentry-element="IconStart" data-sentry-source-file="start-card.component.tsx"><defs><linearGradient id="start_svg__a" x1="0%" x2="100%" y1="0%" y2="100%"><stop offset="0%" stop-color="#2e8bf3"></stop><stop offset="100%" stop-color="#025dc5"></stop></linearGradient></defs><path fill="url(#start_svg__a)" d="M12.275 15.525q1.75 0 2.975-1.125t1.225-2.725q0-1.425-.913-2.412t-2.212-.988q-1.175 0-1.987.75t-.813 1.85q0 .475.188.925t.537.825L12.7 11.2q-.075-.05-.112-.125t-.038-.175q0-.275.225-.438t.575-.162q.5 0 .825.412t.325.988q0 .775-.638 1.313t-1.562.537q-1.175 0-1.987-.95T9.5 10.275q0-.725.275-1.388t.775-1.162L9.125 6.3q-.8.775-1.225 1.8t-.425 2.15q0 2.2 1.4 3.738t3.4 1.537M6 22v-4.3q-1.425-1.3-2.212-3.037T3 11q0-3.75 2.625-6.375T12 2q3.125 0 5.538 1.838t3.137 4.787l1.3 5.125q.125.475-.175.863T21 15h-2v3q0 .825-.587 1.413T17 20h-2v2h-2v-4h4v-5h2.7l-.95-3.875q-.575-2.275-2.45-3.7T12 4Q9.1 4 7.05 6.025T5 10.95q0 1.5.613 2.85t1.737 2.4l.65.6V22zm6.35-9"></path></svg>

                                <h1>
                                    Get ready to start the <span>IQ test!</span>
                                </h1>
                            </div>

                            <div className={style['Start_wrap_cont_items']}>
                                <div className={style['Start_wrap_cont_items_item']}>
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 13" data-sentry-element="IconCheckmark" data-sentry-source-file="start-card.component.tsx"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.333" d="m1.31 6.8 4.95 4.95 9.899-9.9"></path></svg>
                                    <p>You will get 25 questions with growing difficulty</p>
                                </div>
                                <div className={style['Start_wrap_cont_items_item']}>
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 13" data-sentry-element="IconCheckmark" data-sentry-source-file="start-card.component.tsx"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.333" d="m1.31 6.8 4.95 4.95 9.899-9.9"></path></svg>
                                    <p>Select the right answer out of the 6 options</p>
                                </div>
                                <div className={style['Start_wrap_cont_items_item']}>
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 13" data-sentry-element="IconCheckmark" data-sentry-source-file="start-card.component.tsx"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.333" d="m1.31 6.8 4.95 4.95 9.899-9.9"></path></svg>
                                    <p>You can skip the question and return back later</p>
                                </div>
                            </div>

                            <div className={style['Start_wrap_cont_but']}>

                                <Link to="/quiz">
                                    <button>Start IQ Test</button>
                                </Link>

                            </div>

                            <p>Today's average IQ score: 112</p>
                        </div>
                    </div>
                </div>
            </Main>
        </>
    );
}


export default Start;
