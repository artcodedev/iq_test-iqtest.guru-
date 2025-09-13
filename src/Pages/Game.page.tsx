import { useParams, useNavigate } from "react-router-dom";
import style from '../Style/Pages/Game.module.scss';
import games from '../Static/Games.json';
import { useEffect, useState } from "react";
import { useCookies } from "react-cookie";


const Game = () => {

    const { game } = useParams();
    const [urlGame, setUrlGame] = useState<string>('');
    const navigate = useNavigate();
    const [cookies, _] = useCookies();

    useEffect(() => {

        const index_game = games.find(g => g.alias === game);

        index_game == undefined ? navigate('/games') : setUrlGame(index_game.url)

    });

    useEffect(() => {

        if (!cookies.token) navigate('/');

    }, []);

    return (
        <>
            <div className={style['Game']}>

                <div className={style['Game_iframe']}>
                    <iframe src={urlGame} />
                </div>

                <div className={style['Game_but']}>

                    <button onClick={() => navigate('/games')}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" ><path d="m15 18-6-6 6-6"></path></svg>
                        Back
                    </button>
                </div>

            </div>
        </>
    );
}

export default Game;