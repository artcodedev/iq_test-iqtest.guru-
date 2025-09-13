

import style from '../Style/Components/ResultsThatInspireUs.module.scss';

const ResultsThatInspireUs = () => {
    return (
        <>
            <div className={style['ResultsThatInspireUs']}>
                <div className={style['ResultsThatInspireUs_wrap']}>

                    <h2>Results that inspire us</h2>

                    <div className={style['ResultsThatInspireUs_wrap_items']}>

                        <div className={style['ResultsThatInspireUs_wrap_items_item']}>

                            <div className={style['ResultsThatInspireUs_wrap_items_item_img']}>
                                <img src="/public/img/avatar.jpeg" />
                            </div>

                            <h3>Sarah Johnson, 32</h3>

                            <div className={style['ResultsThatInspireUs_wrap_items_item_location']}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-sentry-element="MapPin" data-sentry-source-file="card.component.tsx"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>

                                <span>United States</span>
                            </div>

                            <p>Taking the IQ Labs test was eye-opening! The personalized learning plan helped me improve my cognitive skills in just 3 months.</p>
                        </div>

                        <div className={style['ResultsThatInspireUs_wrap_items_item']}>

                            <div className={style['ResultsThatInspireUs_wrap_items_item_img']}>
                                <img src="/public/img/avatar_2.jpeg" />
                            </div>

                            <h3>Marcus Chen, 54</h3>

                            <div className={style['ResultsThatInspireUs_wrap_items_item_location']}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-sentry-element="MapPin" data-sentry-source-file="card.component.tsx"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>

                                <span>Singapore</span>
                            </div>

                            <p>The detailed analysis of my cognitive strengths and weaknesses was incredibly accurate. My problem-solving abilities have improved dramatically!</p>
                        </div>

                        <div className={style['ResultsThatInspireUs_wrap_items_item']}>

                            <div className={style['ResultsThatInspireUs_wrap_items_item_img']}>
                                <img src="/public/img/avatar_3.jpeg" />
                            </div>

                            <h3>Emma Williams, 24</h3>

                            <div className={style['ResultsThatInspireUs_wrap_items_item_location']}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-sentry-element="MapPin" data-sentry-source-file="card.component.tsx"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>

                                <span>United Kingdom</span>
                            </div>

                            <p>I was skeptical at first, but the IQ Labs learning plan was tailored perfectly to my needs. My academic performance has improved significantly.</p>
                        </div>

                    </div>

                </div>

            </div>
        </>
    );
}

export default ResultsThatInspireUs;