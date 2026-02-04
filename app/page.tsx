import EventCard from '@/components/EventCard'
import ExploreBtn from '@/components/ExploreBtn'
import React from 'react'
import { events } from '@/lib/constants'
const Home = () => {
  return (
    <div>
      <section>
        <h1 className='text-center'>The hub for every dev <br /> event you cant miss</h1>
        <p className="text-center mt-5">Hackathons, meetups, and conferences, All in one plcae</p>
        <ExploreBtn />
        <div className='mt-7 space-y-7'>
          <h3>Featured Event</h3>
          <ul className='events'>
            
              {
                events.map((event)=>(
                 <li key={event.title}>
                  <EventCard {...event}/>
                 </li>
                ))
              }
           
          </ul>
        </div>
      </section>
    </div>
  )
}

export default Home