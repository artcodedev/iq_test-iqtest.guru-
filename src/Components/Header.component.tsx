

import { Link } from 'react-router-dom';
import style from '../Style/Components/Header.module.scss';

import BurgerButtonUI from './UIKIT/BurgerButtonUI.component';
import Panel from './Panel.component';
import { useState } from 'react';
import { useStepsStore } from '../Story/store';

interface Props {
    showMenu: boolean
    time: boolean
    size?: boolean
    minutes: number
    seconds: number
    email?: boolean
    border?: boolean
}

const Header = ({ ...pr }: Props) => {

    const [showPanel, setShowPanel] = useState<boolean>(false);
    const [burger, setBurger] = useState<boolean>(false);

    const openPanel = () => {
        setBurger(burger ? false : true);
        setShowPanel(showPanel ? false : true);
    }

    return (
        <>

            <Panel open={showPanel} onClick={openPanel}/>

            <header className={style['Header']} style={pr.border ? { boxShadow: '0 0 0px rgba(0,0,0,0)', borderBottom: '2px solid #f5f6f7' } : {}}>

                <div className={style['Header_wrap']} style={pr.size ? { maxWidth: '980px' } : {}}>

                    <div className={style['Header_wrap_logo']}>

                        <Link to="/">
                            <div className={style['Header_wrap_logo_wrap']}>
                                <div className={style['Header_wrap_logo_wrap_logo']}>
                                    <img src='./public/svg/logo.svg' />
                                </div>

                                <div className={style['Header_wrap_logo_wrap_txt']}>IQ Labs</div>
                            </div>
                        </Link>

                    </div>

                    {pr.email ? <div className={style['Header_wrap_email']}>
                        <div className={style['Header_wrap_email_item']}>
                            <div className={style['Header_wrap_email_item_title']}>
                                <div className=''>
                                    <span>{useStepsStore.getState().email?.slice(0, 1).toLocaleUpperCase()}</span>
                                </div>
                            </div>
                            <div className={style['Header_wrap_email_item_email']}>{useStepsStore.getState().email || ''}</div>

                        </div>
                    </div>
                        : null}

                    {pr.time ? <div className={style['Header_wrap_timer']}>
                        <div className={style['Header_wrap_timer_cont']}>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" data-sentry-element="IconStopwatch" data-sentry-source-file="quiz-timer.component.tsx"><path fill="currentColor" d="M9 3V1h6v2zm2 11h2V8h-2zm1 8q-1.85 0-3.488-.712T5.65 19.35t-1.937-2.863T3 13t.713-3.488T5.65 6.65t2.863-1.937T12 4q1.55 0 2.975.5t2.675 1.45l1.4-1.4 1.4 1.4-1.4 1.4Q20 8.6 20.5 10.025T21 13q0 1.85-.713 3.488T18.35 19.35q-1.225 1.225-2.863 1.938T12 22m0-2q2.9 0 4.95-2.05T19 13t-2.05-4.95T12 6 7.05 8.05 5 13t2.05 4.95T12 20m0-7"></path></svg>
                            <div className={style['Header_wrap_timer_cont_time']}>{pr.minutes < 10 && '0'}{pr.minutes}:{pr.seconds < 10 && '0'}{pr.seconds}</div>
                        </div>
                    </div> : null}

                    {pr.showMenu ? <div className={style['Header_wrap_but']}>

                        {pr.showMenu ? <> <div className={style['Header_wrap_but_burger']}>
                            <BurgerButtonUI burder={burger} onClick={openPanel} />
                        </div>

                            <Link to="/login" className={style['Header_wrap_but_a']}>
                                <button className={style['Header_wrap_but_a_login']}>Log in</button>
                            </Link>

                            <Link to="/start" className={style['Header_wrap_but_a']}>
                                <button className={style['Header_wrap_but_a_start_test']}>Start test</button>
                            </Link>

                        </> : null}

                    </div> : null}

                </div>
            </header>
        </>
    );
}

export default Header;
