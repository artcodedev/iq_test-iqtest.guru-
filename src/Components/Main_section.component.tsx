
import { Link } from 'react-router-dom';
import style from '../Style/Components/Main_section.module.scss';


const Main_section = () => {
    return (
        <>
            <div className={style['Main']}>

                <div className={style['Main_wrap']}>

                    <div className={style['Main_wrap_txt']}>
                        <h1>
                            Discover your true <br /> <span>IQ score</span> <br /> in 3 minutes
                        </h1>
                        <Link to="/start">
                            <button className={style['Main_wrap_txt_but']}>
                                <div className={style['Main_wrap_txt_but_txt']}>Start test</div>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 15 14"><path fill="#fff" d="m5.938 1.094.687-.688c.313-.281.781-.281 1.063 0L13.78 6.47c.281.312.281.781 0 1.062l-6.094 6.094c-.28.281-.75.281-1.062 0l-.688-.688a.814.814 0 0 1 0-1.093L9.72 8.25H.75A.72.72 0 0 1 0 7.5v-1a.74.74 0 0 1 .75-.75h8.969L5.938 2.187c-.282-.312-.313-.78 0-1.093"></path></svg>
                            </button>
                        </Link>
                    </div>

                    <div className={style['Main_wrap_certificate']}>
                        <img src="./public/img/cer1.png" />
                    </div>

                </div>

            </div>
        </>
    );
}

export default Main_section;