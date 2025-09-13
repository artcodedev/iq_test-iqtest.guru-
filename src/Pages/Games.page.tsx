
import { Link } from 'react-router-dom';
import HeaderPF from '../Components/HeaderPF.component';
import MobileMenu from '../Components/MobileMenu.component';
import style from '../Style/Pages/Games.module.scss';
import Rating from '@mui/material/Rating';
import { useEffect, useState } from 'react';
import games from '../Static/Games.json';
import { useNavigate } from "react-router-dom";
import { useCookies } from 'react-cookie';
// import Setting from '../Components/Setting.component';


const Games = () => {

    const [type_game, setTypeGame] = useState<string>('all');
    const [cookies, _] = useCookies();

    const menu = [
        {
            "title": 'All Games',
            "type": 'all'
        },
        {
            "title": 'New',
            "type": 'new'
        },
        {
            "title": 'Pattern Recognition',
            "type": 'pattern_recognition'
        },
        {
            "title": 'Visual-Spatial',
            "type": 'visual_spatial'
        },
        {
            "title": 'Number Games',
            "type": 'number_games'
        },
        {
            "title": 'Strategy',
            "type": 'strategy'
        },
        {
            "title": 'Puzzles',
            "type": 'puzzles'
        },
        {
            "title": 'Word Games',
            "type": 'word_games'
        }
    ]
    const navigate = useNavigate();

    useEffect(() => {

        if (!cookies.token) navigate('/')

    }, []);

    return (
        <>
            <div className={style['Gamas']}>

                <HeaderPF />

                <div className={style['Games_wrap']}>

                    <h1>Games</h1>

                    <div className={style['Games_wrap_menu']}>

                        <div className={style['Games_wrap_menu_ct']}>

                            {menu.map((e) => <div
                                onClick={() => setTypeGame(e.type)}
                                className={`${style['Games_wrap_menu_ct_item']} ${e.type === type_game ? style['Games_wrap_menu_ct_active'] : ''}`}
                            >{e.title}</div>)}

                        </div>

                    </div>

                    <div className={style['Games_wrap_games']}>

                        {games.map((e) => e.type === type_game || type_game === 'all' ? <div className={style['Games_wrap_games_game']}>
                            <div className={style['Games_wrap_games_game_img']}>
                                <img src={e.img} />
                            </div>

                            <div className={style['Games_wrap_games_game_data']}>

                                <div className={style['Games_wrap_games_game_data_title']}>

                                    <img src={e.icon} />

                                    <div className={style['Games_wrap_games_game_data_title_t']}>
                                        <div>{e.title}</div>

                                        <div>
                                            <Rating name="read-only" size="small" value={e.stars} readOnly />
                                            <span>{e.stars}</span>
                                            <span>({e.dw})</span>
                                        </div>
                                        <div>{e.u_title}</div>
                                    </div>

                                    <div className={style['Games_wrap_games_game_data_title_time']}>
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" data-sentry-element="IconStopwatch" data-sentry-source-file="game-card.component.tsx"><path fill="currentColor" d="M9 3V1h6v2zm2 11h2V8h-2zm1 8q-1.85 0-3.488-.712T5.65 19.35t-1.937-2.863T3 13t.713-3.488T5.65 6.65t2.863-1.937T12 4q1.55 0 2.975.5t2.675 1.45l1.4-1.4 1.4 1.4-1.4 1.4Q20 8.6 20.5 10.025T21 13q0 1.85-.713 3.488T18.35 19.35q-1.225 1.225-2.863 1.938T12 22m0-2q2.9 0 4.95-2.05T19 13t-2.05-4.95T12 6 7.05 8.05 5 13t2.05 4.95T12 20m0-7"></path></svg>
                                        <span>{e.time}</span>
                                    </div>

                                </div>

                                <p>{e.description}</p>

                                <div className={style['Games_wrap_games_game_data_play']}>
                                    <Link to={`/game/${e.alias}`}>
                                        <button>Play</button>
                                    </Link>
                                </div>


                            </div>
                        </div> : <></>)}

                    </div>
                </div>

                <MobileMenu />

            </div>
        </>
    );
}

export default Games;