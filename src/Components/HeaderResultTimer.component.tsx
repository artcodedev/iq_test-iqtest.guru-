import { useEffect, useState } from 'react';
import style from '../Style/Components/HeaderResultTimer.module.scss';


const HeaderResultTimer = () => {


    const [minutes, setMinutes] = useState<number>(0);
    const [seconds, setSeconds] = useState<number>(0);

    useEffect(() => {

        const minute: number = 60000;

        let create_at: number = Date.parse(new Date().toLocaleString("en-US", { timeZone: "Europe/Moscow" }));

        let timer = create_at + 120000;

        let timer_id = setInterval(() => {

            const create_at_c: number = Date.parse(new Date().toLocaleString("en-US", { timeZone: "Europe/Moscow" }));

            const timestamp: number = timer - create_at_c;

            const tim: boolean = create_at_c < timer;

            const min = tim ? Math.floor(timestamp / minute) : 0
            const sec = tim ? Number(((timestamp % minute) / 1000).toFixed(0)) : 0;

            if (sec == 0 && min == 0) {
                timer =  Date.parse(new Date().toLocaleString("en-US", { timeZone: "Europe/Moscow" })) + 120000;
            }

            setMinutes(min);
            setSeconds(sec)

        }, 1000);

        return () => clearInterval(timer_id);

    }, []);

    return (
        <>

            <div className={style['HeaderResultTimer']}>
                <div className={style['HeaderResultTimer_wrap']}>
                    <div className={style['HeaderResultTimer_wrap_title']}>
                        <span>IQ Score only $0.59!</span>
                        <span> Offer ends in </span>
                    </div>
                    <div className={style['HeaderResultTimer_wrap_timer']}>
                        <span>{minutes < 10 && '0'}{minutes}</span>
                        <span>:</span>
                        <span>{seconds < 10 && '0'}{seconds}</span>
                    </div>
                </div>

            </div>
        </>
    );
}

export default HeaderResultTimer;