


import style from '../Style/Components/Main.module.scss';

interface Props {
    children: React.ReactNode
    background?: boolean
    hv?: boolean
}

const Main = ({ ...pr }: Props) => {
    return (
        <>

            <div className={`${style['Main']} ${pr.hv ? style['Main_hv'] : ''}`} style={pr.background ? { background: 'linear-gradient(40deg,rgba(233, 245, 254, 0.97) 0%, rgb(233, 245, 254) 50%, rgb(252, 252, 252) 80%) ' } : {}}>

                <div className={style['Main_wrap']}>
                    {pr.children}
                </div>
            </div>
        </>
    );
}

export default Main;