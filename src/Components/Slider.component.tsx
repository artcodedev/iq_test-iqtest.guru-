
import style from '../Style/Components/Slider.module.scss';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { Rating } from '@mui/material';

const ArorwLeft = (props: { className: any; style: any; onClick: any; }) => {
    const { className, style, onClick } = props;
    return (
        <svg xmlns="http://www.w3.org/2000/svg" className={className} style={{ ...style, display: "block", color: '#40837f' }} onClick={onClick} fill="none" stroke="currentColor" viewBox="0 0 24 24" ><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m9 5 7 7-7 7"></path></svg>
    );
}

function ArorwRight(props: { className: any; style: any; onClick: any; }) {
    const { className, style, onClick } = props;
    return (
        <svg xmlns="http://www.w3.org/2000/svg" className={className} style={{ ...style, display: "block", color: '#40837f', transform: 'rotate(180deg)' }} onClick={onClick} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m9 5 7 7-7 7"></path></svg>
    );
}

const SlickSlider = () => {

    var settings = {
        arrow: true,
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        nextArrow: <ArorwLeft className={undefined} style={undefined} onClick={undefined} />,
        prevArrow: <ArorwRight className={undefined} style={undefined} onClick={undefined} />,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    infinite: true,
                    dots: false
                }
            },
            {
                breakpoint: 700,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    initialSlide: 1
                }
            }
        ]
    };

    return (
        <>
            <div className={style['Slider']}>

                <Slider {...settings}>
                    <div className={style['Slider_item']}>
                        <div className={style['Slider_item_block']}>
                            <div className={style['Slider_item_block_titles']}>
                                <div className={style['Slider_item_block_name']}>
                                    <div className={style['Slider_item_block_name_txt']}>Smith R.</div>
                                    <div>
                                        <Rating name="size-small" defaultValue={5} size="small" />
                                    </div>
                                </div>
                                <div className={style['Slider_item_block_titles_ver']}>
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="#0d766e" viewBox="0 0 24 24" data-sentry-element="IconReviewCheck" data-sentry-source-file="review-card.component.tsx"><path d="M19.965 8.521Q20 8.26 20 8c0-2.379-2.143-4.288-4.521-3.965C14.786 2.802 13.466 2 12 2s-2.786.802-3.479 2.035C6.138 3.712 4 5.621 4 8q0 .26.035.521C2.802 9.215 2 10.535 2 12s.802 2.785 2.035 3.479A4 4 0 0 0 4 16c0 2.379 2.138 4.283 4.521 3.965C9.214 21.198 10.534 22 12 22s2.786-.802 3.479-2.035C17.857 20.283 20 18.379 20 16q0-.26-.035-.521C21.198 14.785 22 13.465 22 12s-.802-2.785-2.035-3.479m-9.01 7.895-3.667-3.714 1.424-1.404 2.257 2.286 4.327-4.294 1.408 1.42z"></path></svg>
                                    <div>Verified Customer</div>
                                </div>

                            </div>
                            <div className={style['Slider_item_block_coment']}>
                                Good test, passed and was satisfied with this service.
                            </div>
                            <div className={style['Slider_item_block_time']}>
                                USA, Washington, 1 hour ago
                            </div>
                        </div>
                    </div>

                    <div className={style['Slider_item']}>
                        <div className={style['Slider_item_block']}>
                            <div className={style['Slider_item_block_titles']}>
                                <div className={style['Slider_item_block_name']}>
                                    <div className={style['Slider_item_block_name_txt']}>Thomas K.</div>
                                    <div>
                                        <Rating name="size-small" defaultValue={5} size="small" />
                                    </div>
                                </div>
                                <div className={style['Slider_item_block_titles_ver']}>
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="#0d766e" viewBox="0 0 24 24" data-sentry-element="IconReviewCheck" data-sentry-source-file="review-card.component.tsx"><path d="M19.965 8.521Q20 8.26 20 8c0-2.379-2.143-4.288-4.521-3.965C14.786 2.802 13.466 2 12 2s-2.786.802-3.479 2.035C6.138 3.712 4 5.621 4 8q0 .26.035.521C2.802 9.215 2 10.535 2 12s.802 2.785 2.035 3.479A4 4 0 0 0 4 16c0 2.379 2.138 4.283 4.521 3.965C9.214 21.198 10.534 22 12 22s2.786-.802 3.479-2.035C17.857 20.283 20 18.379 20 16q0-.26-.035-.521C21.198 14.785 22 13.465 22 12s-.802-2.785-2.035-3.479m-9.01 7.895-3.667-3.714 1.424-1.404 2.257 2.286 4.327-4.294 1.408 1.42z"></path></svg>
                                    <div>Verified Customer</div>
                                </div>

                            </div>
                            <div className={style['Slider_item_block_coment']}>
                                I've noticed how better now I can concentrate
                            </div>
                            <div className={style['Slider_item_block_time']}>
                                USA, Colorado, 4 hour ago
                            </div>
                        </div>
                    </div>

                    <div className={style['Slider_item']}>
                        <div className={style['Slider_item_block']}>
                            <div className={style['Slider_item_block_titles']}>
                                <div className={style['Slider_item_block_name']}>
                                    <div className={style['Slider_item_block_name_txt']}>Toskis A.</div>
                                    <div>
                                        <Rating name="size-small" defaultValue={5} size="small" />
                                    </div>
                                </div>
                                <div className={style['Slider_item_block_titles_ver']}>
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="#0d766e" viewBox="0 0 24 24" data-sentry-element="IconReviewCheck" data-sentry-source-file="review-card.component.tsx"><path d="M19.965 8.521Q20 8.26 20 8c0-2.379-2.143-4.288-4.521-3.965C14.786 2.802 13.466 2 12 2s-2.786.802-3.479 2.035C6.138 3.712 4 5.621 4 8q0 .26.035.521C2.802 9.215 2 10.535 2 12s.802 2.785 2.035 3.479A4 4 0 0 0 4 16c0 2.379 2.138 4.283 4.521 3.965C9.214 21.198 10.534 22 12 22s2.786-.802 3.479-2.035C17.857 20.283 20 18.379 20 16q0-.26-.035-.521C21.198 14.785 22 13.465 22 12s-.802-2.785-2.035-3.479m-9.01 7.895-3.667-3.714 1.424-1.404 2.257 2.286 4.327-4.294 1.408 1.42z"></path></svg>
                                    <div>Verified Customer</div>
                                </div>

                            </div>
                            <div className={style['Slider_item_block_coment']}>
                               Replacement service test for my IQ, I recommend everyone to take it.
                            </div>
                            <div className={style['Slider_item_block_time']}>
                                USA, Louisiana, 2 hour ago
                            </div>
                        </div>
                    </div>

                    <div className={style['Slider_item']}>
                        <div className={style['Slider_item_block']}>
                            <div className={style['Slider_item_block_titles']}>
                                <div className={style['Slider_item_block_name']}>
                                    <div className={style['Slider_item_block_name_txt']}>Rengus R.</div>
                                    <div>
                                        <Rating name="size-small" defaultValue={5} size="small" />
                                    </div>
                                </div>
                                <div className={style['Slider_item_block_titles_ver']}>
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="#0d766e" viewBox="0 0 24 24" data-sentry-element="IconReviewCheck" data-sentry-source-file="review-card.component.tsx"><path d="M19.965 8.521Q20 8.26 20 8c0-2.379-2.143-4.288-4.521-3.965C14.786 2.802 13.466 2 12 2s-2.786.802-3.479 2.035C6.138 3.712 4 5.621 4 8q0 .26.035.521C2.802 9.215 2 10.535 2 12s.802 2.785 2.035 3.479A4 4 0 0 0 4 16c0 2.379 2.138 4.283 4.521 3.965C9.214 21.198 10.534 22 12 22s2.786-.802 3.479-2.035C17.857 20.283 20 18.379 20 16q0-.26-.035-.521C21.198 14.785 22 13.465 22 12s-.802-2.785-2.035-3.479m-9.01 7.895-3.667-3.714 1.424-1.404 2.257 2.286 4.327-4.294 1.408 1.42z"></path></svg>
                                    <div>Verified Customer</div>
                                </div>

                            </div>
                            <div className={style['Slider_item_block_coment']}>
                               I haven't found a better service yet, I recommend it to everyone.
                            </div>
                            <div className={style['Slider_item_block_time']}>
                                USA, Kentucky, 1 hour ago
                            </div>
                        </div>
                    </div>

                    <div className={style['Slider_item']}>
                        <div className={style['Slider_item_block']}>
                            <div className={style['Slider_item_block_titles']}>
                                <div className={style['Slider_item_block_name']}>
                                    <div className={style['Slider_item_block_name_txt']}>Egarsf T.</div>
                                    <div>
                                        <Rating name="size-small" defaultValue={5} size="small" />
                                    </div>
                                </div>
                                <div className={style['Slider_item_block_titles_ver']}>
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="#0d766e" viewBox="0 0 24 24" data-sentry-element="IconReviewCheck" data-sentry-source-file="review-card.component.tsx"><path d="M19.965 8.521Q20 8.26 20 8c0-2.379-2.143-4.288-4.521-3.965C14.786 2.802 13.466 2 12 2s-2.786.802-3.479 2.035C6.138 3.712 4 5.621 4 8q0 .26.035.521C2.802 9.215 2 10.535 2 12s.802 2.785 2.035 3.479A4 4 0 0 0 4 16c0 2.379 2.138 4.283 4.521 3.965C9.214 21.198 10.534 22 12 22s2.786-.802 3.479-2.035C17.857 20.283 20 18.379 20 16q0-.26-.035-.521C21.198 14.785 22 13.465 22 12s-.802-2.785-2.035-3.479m-9.01 7.895-3.667-3.714 1.424-1.404 2.257 2.286 4.327-4.294 1.408 1.42z"></path></svg>
                                    <div>Verified Customer</div>
                                </div>

                            </div>
                            <div className={style['Slider_item_block_coment']}>
                                I recommend the IQ lab service to assess your intellect, my whole family has used the service.
                            </div>
                            <div className={style['Slider_item_block_time']}>
                                USA, Arizona, 2 hour ago
                            </div>
                        </div>
                    </div>

                </Slider >
            </div >
        </>
    );
}

export default SlickSlider;