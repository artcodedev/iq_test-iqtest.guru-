
import style from '../Style/Components/Progress.module.scss';


const Progress = ({progress} : {progress: number}) => {
    return (
        <>
            <div className={style['Progress']}>
                <div className={style['Progress_wrap']}>
                    <div className={style['Progress_wrap_progress']}>
                        <div className={style['Progress_wrap_progress_line']} style={{width: `${progress}%`}}></div>
                        <div className={style['Progress_wrap_progress_persent']}>{progress}%</div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Progress;