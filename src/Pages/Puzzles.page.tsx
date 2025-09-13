import { Link } from 'react-router-dom';
import HeaderPF from '../Components/HeaderPF.component';
import MobileMenu from '../Components/MobileMenu.component';
import style from '../Style/Pages/Puzzles.module.scss';

const Puzzles = () => {

    const puzzles = [
        {
            title: "Puzzle 1",
            img: '/public/img/pizzle_1.jpeg'
        },
        {
            title: "Puzzle 1",
            img: '/public/img/pizzle_1.jpeg'
        },
        {
            title: "Puzzle 1",
            img: '/public/img/pizzle_1.jpeg'
        },
        {
            title: "Puzzle 1",
            img: '/public/img/pizzle_1.jpeg'
        },
        {
            title: "Puzzle 1",
            img: '/public/img/pizzle_1.jpeg'
        },
         {
            title: "Puzzle 1",
            img: '/public/img/pizzle_1.jpeg'
        },
        {
            title: "Puzzle 1",
            img: '/public/img/pizzle_1.jpeg'
        },
        {
            title: "Puzzle 1",
            img: '/public/img/pizzle_1.jpeg'
        },
        {
            title: "Puzzle 1",
            img: '/public/img/pizzle_1.jpeg'
        },
        {
            title: "Puzzle 1",
            img: '/public/img/pizzle_1.jpeg'
        }
    ]

    return (
        <>
            <div className={style['Puzzles']}>

                <HeaderPF />

                <div className={style['Puzzles_wrap']}>
                    <h2>
                        Puzzles
                    </h2>

                    <div className={style['Puzzles_wrap_games']}>
                      
                        {puzzles.map((e) => <Link to="">
                            <div className={style['Puzzles_wrap_games_item']}>
                                <div className={style['Puzzles_wrap_games_item_img']}>
                                    <img src="https://cerebrumiq.com/_next/image?url=%2Fimages%2Fpuzzles%2F1.webp&w=3840&q=75" />
                                </div>
                                <h3>{e.title}</h3>
                                <div className={style['Puzzles_wrap_games_item_but']}>
                                    <button>coming soon</button>
                                </div>
                            </div>
                        </Link>)}
                        
                    </div>
                </div>

                <MobileMenu />

            </div>
        </>
    );
}

export default Puzzles;
