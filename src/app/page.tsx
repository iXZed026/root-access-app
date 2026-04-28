import CoursesWrapper from '@/components/CoursesWrapper/CoursesWrapper'
import Hero from '@/components/Hero/Hero'

function Home() {
  return (
    <div>
      <Hero />
      <CoursesWrapper title={'new'} />
      <CoursesWrapper title={'popular'} />
    </div>
  )
}

export default Home