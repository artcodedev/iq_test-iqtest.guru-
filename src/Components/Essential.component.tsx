

import { Link } from 'react-router-dom';
import style from '../Style/Components/Essential.module.scss';

const Essential = () => {
    return (
        <>

            <div className={style['Essential']}>
                <div className={style['Essential_wrap']}>

                    <h3>The <span>5 essential</span> cognitive skills you can improve:</h3>
                    <p>These core mental abilities form the foundation of your cognitive potential. Begin training to enhance all five skills.</p>

                    <div className={style['Essential_wrap_cont']}>

                        <div className={style['Essential_wrap_cont_item']}>
                            <div className={style['Essential_wrap_cont_item_svg']}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"></path></svg>
                            </div>
                            <div className={style['Essential_wrap_cont_item_txt']}>
                                <h3>Reaction</h3>
                                <p>Sharpen lightning-fast responses</p>
                            </div>
                        </div>

                        <div className={style['Essential_wrap_cont_item']}>
                            <div className={style['Essential_wrap_cont_item_svg']}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"></path><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"></path><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"></path><path d="M17.599 6.5a3 3 0 0 0 .399-1.375"></path><path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"></path><path d="M3.477 10.896a4 4 0 0 1 .585-.396"></path><path d="M19.938 10.5a4 4 0 0 1 .585.396"></path><path d="M6 18a4 4 0 0 1-1.967-.516"></path><path d="M19.967 17.484A4 4 0 0 1 18 18"></path></svg>
                            </div>
                            <div className={style['Essential_wrap_cont_item_txt']}>
                                <h3>Logic</h3>
                                <p>Master complex problem-solving</p>
                            </div>
                        </div>

                        <div className={style['Essential_wrap_cont_item']}>
                            <div className={style['Essential_wrap_cont_item_svg']}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"></path><path d="M9 18h6"></path><path d="M10 22h4"></path></svg>
                            </div>
                            <div className={style['Essential_wrap_cont_item_txt']}>
                                <h3>Memory</h3>
                                <p>Unlock superior recall ability</p>
                            </div>
                        </div>

                        <div className={style['Essential_wrap_cont_item']}>
                            <div className={style['Essential_wrap_cont_item_svg']}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M3 7V5a2 2 0 0 1 2-2h2"></path><path d="M17 3h2a2 2 0 0 1 2 2v2"></path><path d="M21 17v2a2 2 0 0 1-2 2h-2"></path><path d="M7 21H5a2 2 0 0 1-2-2v-2"></path></svg>
                            </div>
                            <div className={style['Essential_wrap_cont_item_txt']}>
                                <h3>Concentration</h3>
                                <p>Achieve laser-sharp focus</p>
                            </div>
                        </div>

                        <div className={style['Essential_wrap_cont_item']}>
                            <div className={style['Essential_wrap_cont_item_svg']}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="10" x2="14" y1="2" y2="2"></line><line x1="12" x2="15" y1="14" y2="11"></line><circle cx="12" cy="14" r="8"></circle></svg>
                            </div>
                            <div className={style['Essential_wrap_cont_item_txt']}>
                                <h3>Speed</h3>
                                <p>Accelerate mental processing</p>
                            </div>
                        </div>

                    </div>


                    <div className={style['Essential_wrap_but']}>
                        <Link to="/start">
                            <button>
                                Start training
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Essential;