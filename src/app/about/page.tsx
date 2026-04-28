import AboutOpration from '@/components/AboutPage/AboutOpration'
import AboutServices from '@/components/AboutPage/AboutServices'
import AboutTeam from '@/components/AboutPage/AboutTeam'
import AboutWhyUs from '@/components/AboutPage/AboutWhyUs'

function About() {
    return (
        <div className='overflow-hidden'>
            <div className='
                    page-animation
                    text-sm 
                    p-8 
                    background2
                    mt-10 
                    rounded-lg
        '>
                <h1 className='text-2xl font-bold mb-10'>About Us</h1>
                <div className='flex flex-col gap-8'>
                    <div>
                        <h2 className='mb-4 font-semibold text-lg'>Welcome to Root Access</h2>
                        <p className='leading-7 text-justify'>
                            Root Access is a learning platform dedicated to helping people grow their skills in IT and modern technologies.We design practical, up‑to‑date training courses that focus on real‑world experience rather than theory alone.Our mission is to make technical knowledge accessible, clear, and useful for learners at any level.Each course is crafted by experts who understand the needs of today’s tech industry.At Root Access, we empower you to build confidence, gain hands‑on skills, and move forward in your IT journey.
                        </p>
                    </div>
                    <AboutOpration />
                    <AboutServices />
                    <AboutTeam />
                    <AboutWhyUs />
                </div>
            </div>
        </div>
    )
}

export default About