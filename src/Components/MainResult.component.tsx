

import style from '../Style/Components/MainResult.module.scss';
import Marquee_c from '../Components/Marquee.component';
import { useState } from 'react';
import { Fetch } from '../Utils/Fetch';
import { useStepsStore } from '../Story/store';
import CircularProgress from '@mui/material/CircularProgress';

// const ip = 'http://localhost:5010'
const ip = ''

const MainResult = () => {

    const [loading, setLoading] = useState<boolean>(false);
    const [startPayBut, setStartPayBut] = useState(false);

    const startPay = async () => {

        try {

            if (startPayBut) return;

            setLoading(true);
            setStartPayBut(true);

            const data = {
                price: '1',
                email: useStepsStore.getState().email
            }

            const fetch: Response = await Fetch.request(`${ip}/set_lead`, data);

            console.log(fetch)

            if (fetch) {

                if (fetch.status) {

                    window.location.href = fetch.url;

                }
            }

        }
        catch (e: any) {
            console.log(e)
        }
    }

    return (
        <>
            <div className={style['MainResult']}>

                <div className={style['MainResult_wrap']}>

                    <div className={style['MainResult_wrap_cont']}>

                        <div className={style['MainResult_wrap_cont_item']}>
                            <h1>
                                Your Report is Ready!
                                <br />
                                <span>Reveal Your IQ Score Today!</span>
                            </h1>
                            <button onClick={startPay}>
                                {loading ? <><CircularProgress size="30px" color="inherit" /> &nbsp;</> : <></>}
                                Get My IQ Certificate Now!</button>
                        </div>

                        <div className={style['MainResult_wrap_cont_item']}>

                            <div className={style['MainResult_wrap_cont_item_im']}>

                                <div className={style['MainResult_wrap_cont_item_im_t']}>

                                    <div className={style['MainResult_wrap_cont_item_im_t_title']}>
                                        IQ 113
                                    </div>
                                    <div className={style['MainResult_wrap_cont_item_im_t_img']}>
                                        <div className={style['MainResult_wrap_cont_item_im_t_img_title']}>
                                            Coco Chanel
                                        </div>

                                        <div className={style['MainResult_wrap_cont_item_im_t_img_img']}>
                                            <img src="https://cerebrumiq.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fcoco-chanel.3d9c8960.webp&w=384&q=75" />
                                        </div>
                                    </div>

                                </div>

                            </div>

                            <div className={style['MainResult_wrap_cont_item_im']}>

                                <div className={style['MainResult_wrap_cont_item_im_t']}>

                                    <div className={style['MainResult_wrap_cont_item_im_t_title']}>
                                        IQ ???
                                    </div>
                                    <div className={style['MainResult_wrap_cont_item_im_t_img']} style={{ background: '#0070f0', color: '#fff' }}>
                                        <div className={style['MainResult_wrap_cont_item_im_t_img_title']}>
                                            You
                                        </div>

                                        <div className={style['MainResult_wrap_cont_item_im_t_img_img']}>
                                            <img src="https://cerebrumiq.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FyouIq.d6134370.webp&w=384&q=75" />
                                        </div>
                                    </div>

                                </div>

                            </div>

                            <div className={style['MainResult_wrap_cont_item_im']}>

                                <div className={style['MainResult_wrap_cont_item_im_t']}>

                                    <div className={style['MainResult_wrap_cont_item_im_t_title']}>
                                        IQ 160
                                    </div>
                                    <div className={style['MainResult_wrap_cont_item_im_t_img']}>
                                        <div className={style['MainResult_wrap_cont_item_im_t_img_title']}>
                                            Steve Jobs
                                        </div>

                                        <div className={style['MainResult_wrap_cont_item_im_t_img_img']}>
                                            <img src="https://cerebrumiq.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fsteve.fdbe2ef4.webp&w=384&q=75" />
                                        </div>
                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                    <div className={style['MainResult_wrap_marquee']}>
                        <Marquee_c />
                    </div>
                </div>

            </div>
        </>
    );
}

export default MainResult;

