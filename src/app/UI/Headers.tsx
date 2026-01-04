import React from 'react'

const Header = () => {
  return (
    <div>
     <section
      className="relative bg-cover bg-center bg-no-repeat min-h-screen flex flex-col"
      style={{
        backgroundImage: "url('/background2.jpg')", 
      }}
    >
      <div className=" w-full py-4 px-8 flex justify-between items-center">
       
        <div className="font-bold text-white text-lg tracking-widest">Mina Bayat </div>

        
        <nav>
          <ul className="flex space-x-6 text-gray-300 text-sm">
            <li className="hover:scale-120 transition-all cursor-pointer">Home</li>
            <li className="hover:scale-120 transition-all cursor-pointer">Portfolio</li>
            <li className="hover:scale-120 transition-all cursor-pointer">My Skills</li>
            <li className="hover:scale-120 transition-all cursor-pointer">About</li>
            <li className="hover:scale-120 transition-all cursor-pointer">Contact</li>
          </ul>
        </nav>

        
        <button className="bg-white text-gray-900 px-5 py-2 rounded-full font-semibold whitespace-nowrap hover:scale-120 transition-all">
          Book Now
        </button>
      </div>

      
      <div className="grow flex flex-col items-center justify-center text-center px-4 md:px-0">
        <h1 className="text-white text-3xl sm:text-4xl md:text-5xl font-semibold max-w-2xl leading-snug mb-8">
          Hey there! My name is Mina Bayat and i'm a <span className='text-pink-400'>Front-end developer</span>
        </h1>

        <div className="space-x-4 mb-20">
          <button className="bg-white text-gray-900 px-6 py-2 rounded-full font-semibold shadow-md shadow-black hover:bg-gray-200 transition">
            Book Now
          </button>
          <button className="border border-white px-6 py-2 rounded-full font-semibold text-white hover:bg-white hover:text-gray-900 transition">
            Portfolio
          </button>
        </div>

        
        <div className="w-full max-w-4xl flex justify-between text-white px-8">
          <div className=" rounded-md px-6 py-3 flex flex-col items-center space-y-1">
            <span className="text-2xl font-bold">200+</span>
            <span className="text-xs">Happy Customer</span>
            <div className="flex space-x-2 mt-2">
              {[...Array(4)].map((_, i) => (
                <span
                  key={i}
                  className="w-5 h-5 rounded-full bg-gray-400 opacity-70"
                />
              ))}
            </div>
          </div>
          <div className=" rounded-md px-6 py-3 flex flex-col items-center space-y-1 text-right">
            <span className="text-2xl font-bold">10+</span>
            <span className="text-xs">Year of Experience</span>
          </div>
        </div>
      </div>
    </section>
    </div>
  )
}

export default Header
