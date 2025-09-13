

import style from '../Style/Components/WhatIsTheProcess.module.scss';

const WhatIsTheProcess = () => {
    return (
        <>

            <div className={style['WhatIsTheProcess']}>
                <div className={style['WhatIsTheProcess_wrap']}>
                    <h3>What is the process?</h3>

                     <div className={style['WhatIsTheProcess_wrap_cont']}>

                        <div className={style['WhatIsTheProcess_wrap_cont_item']}>
                            <div className={style['WhatIsTheProcess_wrap_cont_item_svg']}>
                               <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"></path><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"></path><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"></path><path d="M17.599 6.5a3 3 0 0 0 .399-1.375"></path><path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"></path><path d="M3.477 10.896a4 4 0 0 1 .585-.396"></path><path d="M19.938 10.5a4 4 0 0 1 .585.396"></path><path d="M6 18a4 4 0 0 1-1.967-.516"></path><path d="M19.967 17.484A4 4 0 0 1 18 18"></path></svg>
                            </div>
                            <div className={style['WhatIsTheProcess_wrap_cont_item_txt']}>
                                <h3>Take a Test</h3>
                                <p>Get an unbiased view of yourself</p>
                            </div>
                        </div>

                        <div className={style['WhatIsTheProcess_wrap_cont_item']}>
                            <div className={style['WhatIsTheProcess_wrap_cont_item_svg']}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" x2="18" y1="20" y2="10"></line><line x1="12" x2="12" y1="20" y2="4"></line><line x1="6" x2="6" y1="20" y2="14"></line></svg>
                            </div>
                            <div className={style['WhatIsTheProcess_wrap_cont_item_txt']}>
                                <h3>Get Your Detailed Report</h3>
                                <p>Learn your strengths and discover areas for growth</p>
                            </div>
                        </div>

                        <div className={style['WhatIsTheProcess_wrap_cont_item']}>
                            <div className={style['WhatIsTheProcess_wrap_cont_item_svg']}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"></path><path d="M9 18h6"></path><path d="M10 22h4"></path></svg>
                            </div>
                            <div className={style['WhatIsTheProcess_wrap_cont_item_txt']}>
                                <h3>Begin Your Journey</h3>
                                <p>Start improving with expert courses and brain training</p>
                            </div>
                        </div>

                     </div>
                </div>
            </div>
        </>
    );
}

export default WhatIsTheProcess;