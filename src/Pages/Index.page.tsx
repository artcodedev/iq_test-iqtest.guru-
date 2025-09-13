

import Header from '../Components/Header.component';
import Main from '../Components/Main.componet';
import Main_section from '../Components/Main_section.component';
import BoostYourAbilities from '../Components/BoostYourAbilities.component';
import Essential from '../Components/Essential.component';
import WhatIsTheProcess from '../Components/WhatIsTheProcess.component';
import Marquee_s from '../Components/Marquee.component';
// import ExploreOurPlans from '../Components/ExploreOurPlans.component';
import Footer from '../Components/Footer.component';
import Questions from '../Components/Questions.component';
import SomeInterestingFacts from '../Components/SomeInterestingFacts.component';

import { Element } from 'react-scroll';
import { useEffect } from 'react';

declare global { interface Window { ym: any } }

const index = () => {

    useEffect(() => {
        if (typeof window.ym === 'function') {
            window.ym(101636861, 'reachGoal', '1_Start_Tutorial');
        }
    }, []);
    
    return (
        <>

            <Header showMenu={true} time={false} minutes={0} seconds={0} />

            <Main>

                <Main_section />

                <Marquee_s />

                <Element name="section1">
                    <WhatIsTheProcess />
                </Element>

                <Essential />

                <BoostYourAbilities />

                <Element name="section3">
                    <ExploreOurPlans />
                </Element>

                <Questions />

                <Element name="section2">
                    <SomeInterestingFacts />
                </Element>

                <Footer />

            </Main>


        </>
    );
}

export default index;