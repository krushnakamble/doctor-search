import React, { useState, useEffect } from 'react';
import { Search, MapPin, Star } from 'lucide-react';
import Navbar from '../components/Navbar';
import { Link, useNavigate } from 'react-router-dom';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [publishedDoctors, setPublishedDoctors] = useState<any[]>([]);

  useEffect(() => {
    // Check if there is a newly published doctor profile in the browser's local memory
    const publishedProfile = localStorage.getItem('doctor_profile_published');
    const userDataStr = localStorage.getItem('userData');
    
    if (publishedProfile && userDataStr) {
      const profile = JSON.parse(publishedProfile);
      const user = JSON.parse(userDataStr);
      
      // Combine user info with their profile details
      setPublishedDoctors([{
        id: user.id || 99,
        name: user.fullName,
        spec: profile.specialization,
        rating: 5.0,
        price: profile.fee,
        hospital: profile.hospital,
        isNew: true
      }]);
    }
  }, []);

  const handleBook = (item: number, name: string, spec: string) => {
    localStorage.setItem('pendingAppointment', JSON.stringify({ id: item, name, spec }));
    alert("Please login first to book an appointment with " + name);
    navigate('/login');
  };

  const staticDoctors = [
    { id: 1, name: "Dr. Sarah Jenkins", spec: "Cardiologist", rating: 4.8, price: 160 },
    { id: 2, name: "Dr. Michael Chen", spec: "Neurologist", rating: 4.9, price: 170 },
    { id: 3, name: "Dr. Emma Watson", spec: "Pediatrician", rating: 4.7, price: 180 },
    { id: 4, name: "Dr. Robert Smith", spec: "Dentist", rating: 4.6, price: 120 },
    { id: 5, name: "Dr. Olivia Taylor", spec: "Cardiologist", rating: 4.9, price: 200 },
    { id: 6, name: "Dr. David Williams", spec: "Neurologist", rating: 4.8, price: 190 }
  ];

  const allDoctors = [...publishedDoctors, ...staticDoctors];

  return (
    <div className="min-h-screen bg-light position-relative">
      <Navbar />

      <main className="container mx-auto mt-16 px-4">
        <section className="text-center max-w-4xl mx-auto space-y-6">
          <h2 className="text-5xl md:text-6xl font-extrabold text-dark leading-tight">
            Find & Book the Best Doctors <br className="hidden md:block" /> 
            <span className="text-primary"> Near You.</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Access thousands of verified specialists, check availability, and book appointments seamlessly without the wait.
          </p>
          
          <div className="mt-8 bg-white p-2 rounded-full shadow-xl flex items-center justify-between border border-gray-100 max-w-3xl mx-auto flex-wrap sm:flex-nowrap">
            <div className="flex flex-1 items-center px-4 w-full sm:w-auto mb-2 sm:mb-0 border-b sm:border-b-0 sm:border-r border-gray-200 py-2 sm:py-0">
              <Search className="text-gray-400 w-5 h-5 mr-2" />
              <input 
                type="text" 
                placeholder="Doctor, specialization..." 
                className="w-full bg-transparent outline-none text-dark"
              />
            </div>
            <div className="flex flex-1 items-center px-4 w-full sm:w-auto mb-2 sm:mb-0 py-2 sm:py-0">
              <MapPin className="text-gray-400 w-5 h-5 mr-2" />
              <input 
                type="text" 
                placeholder="Location (e.g. New York)" 
                className="w-full bg-transparent outline-none text-dark"
              />
            </div>
            <button className="btn-primary rounded-full px-8 py-3 w-full sm:w-auto shadow-lg hover:shadow-primary/50">
              Search
            </button>
          </div>
        </section>

        {/* Categories Section */}
        <section className="mt-20">
          <h3 className="text-2xl font-bold text-center mb-10">Popular Categories</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: "Cardiologist", icon: "❤️", color: "bg-red-50 text-red-500" },
              { name: "Neurologist", icon: "🧠", color: "bg-blue-50 text-blue-500" },
              { name: "Pediatrician", icon: "👶", color: "bg-green-50 text-green-500" },
              { name: "Dentist", icon: "🦷", color: "bg-yellow-50 text-yellow-500" }
            ].map((cat, i) => (
              <div key={i} className={`p-6 rounded-2xl ${cat.color} text-center cursor-pointer hover:scale-105 transition-transform duration-300 border border-transparent hover:border-current shadow-sm`}>
                <span className="text-4xl mb-3 block">{cat.icon}</span>
                <span className="font-bold">{cat.name}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Doctors Grid */}
        <section className="mt-32 pb-20">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h3 className="text-3xl font-bold text-dark">Featured Specialists</h3>
              <p className="text-gray-500 mt-2">Highly rated doctors trusted by top hospitals</p>
            </div>
            <Link to="#" className="text-primary font-medium hover:underline hidden sm:block">View All &rarr;</Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allDoctors.map((doc) => (
              <div key={doc.id} className="card group hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 relative">
                {doc.isNew && (
                  <span className="absolute top-4 right-4 bg-green-500 text-white text-[10px] font-bold px-2 py-1 rounded-full z-20 animate-pulse">
                    NEW MEMBER
                  </span>
                )}
                <div className="h-56 bg-gradient-to-tr from-gray-100 to-gray-200 rounded-lg mb-4 flex items-center justify-center overflow-hidden relative">
                   <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition"></div>
                   <img 
                     src={`https://api.dicebear.com/7.x/notionists/svg?seed=Doc${doc.id}&backgroundColor=e2e8f0`} 
                     alt="Doctor avatar" 
                     className="w-32 h-32 rounded-full border-4 border-white shadow-md z-10"
                   />
                </div>
                
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-xl font-bold text-dark mb-1">{doc.name}</h4>
                    <span className="text-sm font-semibold text-secondary bg-secondary/10 px-3 py-1 rounded-full border border-secondary/20 block w-max">
                      {doc.spec}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded border border-yellow-100 shadow-sm">
                    <Star className="text-yellow-400 w-4 h-4 fill-current" />
                    <span className="font-bold text-yellow-700">{doc.rating}</span>
                  </div>
                </div>
                
                <div className="mt-5 space-y-3 text-sm text-gray-600">
                  <p className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-gray-400"/> {doc.hospital || 'Apollo City Hospital, NY'}
                  </p>
                  <p className="flex items-center gap-2 font-medium">
                    <span className="bg-primary/10 text-primary p-1 rounded">💰</span> ${doc.price} Consultation
                  </p>
                </div>
                
                <button 
                  onClick={() => handleBook(doc.id, doc.name, doc.spec)}
                  className="w-full mt-6 btn-primary bg-white !text-primary border-2 border-primary hover:bg-primary hover:!text-white shadow-none font-bold py-3 transition-colors"
                >
                  Book Appointment
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;
