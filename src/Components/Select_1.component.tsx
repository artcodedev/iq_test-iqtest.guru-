

import style from '../Style/Components/Select_1.module.scss';

const Select_1 = () => {
    return (
        <>
            <div className={style['Select_1']}>
                <div className={style['Select_1_wrap']}>

                    <div className={style['Select_1_wrap_title']}>
                        <h1>Detailed Report</h1>
                        <p>Intellectual Skills Assessment</p>
                    </div>

                    <div className={style['Select_1_wrap_cont']}>

                        <div className={style['Select_1_wrap_cont_test']}>
                            Test
                            <span>IQ</span>
                            Report
                        </div>

                        <div className={style['Select_1_wrap_cont_main']}>
                            <div className={style['Select_1_wrap_cont_main_cont']}>
                                <div className={style['Select_1_wrap_cont_main_cont_logo']}>
                                    <img src="/public/svg/logo.svg" />
                                    <span>IQ Lab</span>
                                </div>


                                <h1>Detailed Report</h1>

                                <p>Intellectual Skills Assessment</p>

                                <div className={style['Select_1_wrap_cont_main_cont_ig']}>
                                    <img src="/public/img/mascot-cover_002.avif" />
                                </div>
                            </div>
                        </div>

                        <div className={style['Select_1_wrap_cont_img']}>
                            <img src="/public/img/mascot-cover_002.avif" />
                        </div>

                    </div>

                </div>
            </div>
        </>
    );
}

export default Select_1;