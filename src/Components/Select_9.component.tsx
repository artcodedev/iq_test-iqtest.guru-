


import style from '../Style/Components/Select_ABC.module.scss';

const Select_9 = () => {
    return (
        <>
           <div className={style['Select_ABC']}>
                <div className={style['Select_ABC_wrap']}>
                    <div className={style['Select_ABC_wrap_title']}>
                        <h2>Pattern Recognition</h2>
                    </div>

                    <p>Pattern recognition is the ability to identify and analyze complex information structures. This skill allows you to detect trends in data, predict outcomes and process information efficiently.</p>

                    <div className={style['Select_ABC_wrap_cont']}>

                        <div className={style['Select_ABC_wrap_cont_txt_ee']}>
                            <p>Your score reflects how well you find order in complex situations. This ability is linked to general intelligence and logical thinking.</p>
                            <p>Research shows that strong pattern recognition correlates with success in many professional fields, making it a valued skill in hiring processes.</p>
                        </div>
                        <div className={style['Select_ABC_wrap_cont_img']}>
                            <img src="/public/img/mascot-pattern_003.avif" />
                        </div>

                    </div>
                </div>
            </div>
        </>
    );
}

export default Select_9;