

import { Link } from 'react-router-dom';
import style from '../Style/Components/MobileMenu.module.scss';

const MobileMenu = () => {
    return (
        <>
            <div className={style['MobileMenu']}>
                <div className={style['MobileMenu_wrap']}>
                    <div className={style['MobileMenu_wrap_items']}>

                        <Link to="">
                            <div className={style['MobileMenu_wrap_items_item']}>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 25 24" height="20"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.147 2v4M16.148 2v4M19.148 4h-14a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2M3.147 10h18"></path><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m9.147 16 2 2 4-4"></path></svg>
                                <div>Today</div>
                            </div>
                        </Link>
                        <Link to="">
                            <div className={style['MobileMenu_wrap_items_item']}>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 25 24" height="20"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6.147 11h4M8.147 9v4M15.148 12h.01M18.148 10h.01M17.468 5H6.828a4 4 0 0 0-3.979 3.59q-.008.077-.017.152c-.08.674-.685 5.714-.685 7.258a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.975 16h4.345a2 2 0 0 1 1.413.586L17.149 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.686-7.258q-.008-.075-.017-.151A4 4 0 0 0 17.469 5"></path></svg>
                                <div>Games</div>
                            </div>
                        </Link>
                        <Link to="">
                           <div className={style['MobileMenu_wrap_items_item']}>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 25 24" height="20"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21.567 10.922a1 1 0 0 0-.019-1.838l-8.57-3.904a2 2 0 0 0-1.66 0l-8.57 3.9a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0zM22.148 10v6"></path><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6.147 12.5V16c0 .796.633 1.559 1.758 2.121s2.651.879 4.243.879c1.59 0 3.117-.316 4.242-.879s1.758-1.325 1.758-2.121v-3.5"></path></svg>
                                <div>Courses</div>
                            </div>
                        </Link>
                        <Link to="">
                            <div className={style['MobileMenu_wrap_items_item']}>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 25 24" height="20"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.537 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414l-1.683 1.683a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.413 2.413 0 0 1-3.414 0L8.757 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.415 2.415 0 0 1 0-3.414L4.537 8.61a1 1 0 0 1 1.68.474A2.5 2.5 0 1 0 9.231 6.07a1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z"></path></svg>
                                <div>Puzzles</div>
                            </div>
                        </Link>
                    </div>

                </div>
            </div>
        </>
    );
}

export default MobileMenu;