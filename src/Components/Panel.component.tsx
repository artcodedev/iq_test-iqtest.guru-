
import style from '../Style/Components/Panel.module.scss';
import { Link } from 'react-scroll';
import { useNavigate } from 'react-router-dom';

interface Props {
    open: boolean
    onClick: () => void
}

const Panel = ({ ...pr }: Props) => {

    const navigate = useNavigate();

    return (
        <>

            <div className={`${style['Panel']} ${ pr.open ? style['Panel_open'] : ''}`}>

                <div className={style['Panel_wrap']}>
                    <nav className={style['Panel_wrap_nav']}>
                        <div className={style['Panel_wrap_nav_item']}>
                            <Link to="section1" smooth={true} onClick={pr.onClick}>How It Works</Link>
                        </div>
    
                        <div className={style['Panel_wrap_nav_item']}>
                            <Link to="section2" smooth={true} onClick={pr.onClick}>Interesting Facts</Link>
                        </div>

                    </nav>

                    <div className={style['Panel_wrap_line']}></div>

                    <div className={style['Panel_wrap_buttons']}>

                        <Link to="/login" onClick={() => navigate('/login')}>Log In</Link>

                        <Link to="/start" onClick={() => navigate('/start')}>Start Test</Link>

                    </div>
                </div>
            </div>
        </>
    );
}

export default Panel;   