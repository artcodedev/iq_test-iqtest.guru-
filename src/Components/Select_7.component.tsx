


import style from '../Style/Components/Select_ABC.module.scss';

const Select_7 = () => {
    return (
        <>
           <div className={style['Select_ABC']}>
                <div className={style['Select_ABC_wrap']}>
                    <div className={style['Select_ABC_wrap_title']}>
                        <h2>Abstract Reasoning</h2>
                    </div>

                    <p>Abstract reasoning is the ability to analyze information and solve problems using conceptual thinking. This skill allows you to process complex ideas without concrete examples, identify underlying priciples in new situations and generate innovative solutions.</p>

                    <div className={style['Select_ABC_wrap_cont']}>

                        <div className={style['Select_ABC_wrap_cont_txt_ee']}>
                            <p>Your score reflects how well you recognize logical patterns and apply new information to solve challenges. This ability is crucial for adapting to unfamiliar scenarios.</p>
                            <p>Research shows that strong abstract reasoning correlates with professional success, making it a valued skill in many hiring processes.</p>
                        </div>
                        <div className={style['Select_ABC_wrap_cont_img']}>
                            <img src="/public/img/mascot-abstract_002.avif" />
                        </div>

                    </div>
                </div>
            </div>
        </>
    );
}

export default Select_7;