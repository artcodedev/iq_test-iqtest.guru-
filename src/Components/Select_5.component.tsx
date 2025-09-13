


import style from '../Style/Components/Select_ABC.module.scss';

const Select_5 = () => {
    return (
        <>
           <div className={style['Select_ABC']}>
                <div className={style['Select_ABC_wrap']}>
                    <div className={style['Select_ABC_wrap_title']}>
                        <h2>Visual Perception</h2>
                    </div>

                    <p>Visual perception is the brain's ability to interpret and understand what we see. This skill enables you to recognise objects and patterns, detect subtle changes in your environment and process visual information quickly.</p>

                    <div className={style['Select_ABC_wrap_cont']}>

                        <div className={style['Select_ABC_wrap_cont_txt_ee']}>
                            <p>Your score measures how well you notice details and identify similarities between objects based on their physical features.</p>
                            <p>Research shows that strong visual perception is crucial for learning and problem-solving, benefiting many professional fields.</p>
                        </div>
                        <div className={style['Select_ABC_wrap_cont_img']}>
                            <img src="/public/img/mascot-visual_002.avif" />
                        </div>

                    </div>
                </div>
            </div>
        </>
    );
}

export default Select_5;