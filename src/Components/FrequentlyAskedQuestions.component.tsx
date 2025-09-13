
import style from '../Style/Components/FrequentlyAskedQuestions.module.scss';
import  FrequentlyAskedQuestionsUI from '../Components/UIKIT/FrequentlyAskedQuestionsIU.component';

const FrequentlyAskedQuestions = () => {

    const answers = [
        {
            title: 'How long does it take to see results?',
            answer: 'While individual results may vary, many users report noticeable improvements in cognitive function and real-world performance within the first few weeks of training.'
        },

        {
            title: 'Can I access the program on multiple devices?',
            answer: 'Yes! Your subscription works seamlessly across all devices—smartphones, tablets, and computers. Your progress automatically syncs everywhere, giving you the flexibility to enhance your cognitive skills whenever and wherever it\'s convenient.'
        },
        
        {
            title: 'What if I have additional questions or need support?',
            answer: 'Our dedicated customer support team is here to help! If you have any additional questions or need assistance, please don\'t hesitate to reach out to us at IqLabs.online@hotmail.com or via the live chat feature on our website. We\'re committed to ensuring your success with IQ Labs'
        }
    ]


    return (
        <>
            <div className={style['FrequentlyAskedQuestions']}>
                <div className={style['FrequentlyAskedQuestions_wrap']}>

                    <h2>
                        <span>FAQs</span>
                        <span>Frequently Asked Questions</span>
                    </h2>

                     <div className={style['FrequentlyAskedQuestions_wrap_cont']}>

                        {answers.map((e) => <FrequentlyAskedQuestionsUI title={e.title} answer={e.answer}/>)}

                    </div> 

                </div>
            </div>
        </>
    );
}

export default FrequentlyAskedQuestions;