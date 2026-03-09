import FooterWrapper from './FooterWrapper';
import FoooterListItems from './FoooterListItems';
import FooterCopyRight from './FooterCopyRight';
import FooterGreenBox from './FooterGreenBox';

function Footer() {

    return (
        <FooterWrapper>
            <div className=' relative my-40 h-100  text-[var(--white-color)]'>
                <FooterGreenBox />
                <div className='absolute top-5'>
                    <div className='footer-body'>
                        <div className=' grid grid-cols-12 gap-8 mb-13 pt-5'>
                            <div className="lg:col-span-4 md:col-span-6 col-span-12">
                                <div>
                                    <h2 className='footer-title'>About Us</h2>
                                    <p
                                        className='footer-about-text'
                                    >
                                        Root Access: Your gateway to IT mastery. We offer expert training courses for aspiring and experienced IT professionals. Learn essential skills, explore practical labs, and join our tech community to advance your career.
                                    </p>
                                </div>
                            </div>
                            <FoooterListItems />
                        </div>
                        <FooterCopyRight />
                    </div>
                </div>
            </div>
        </FooterWrapper>
    )
}

export default Footer