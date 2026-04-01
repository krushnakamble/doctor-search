import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { Calendar, Clock, MapPin, User, FileText, Video, Search, Lock, Edit3, Trash2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'appointments' | 'profile'>('appointments');
  const [userData, setUserData] = useState<any>(null);

  const [appointments, setAppointments] = useState([
    { id: 1, doctor: "Dr. Sarah Jenkins", spec: "Cardiologist", date: "Oct 24, 2026", time: "10:30 AM", status: "Upcoming", type: "In-Person", address: "Apollo City Hospital, NY" },
    { id: 2, doctor: "Dr. Michael Chen", spec: "Neurologist", date: "Oct 15, 2026", time: "02:00 PM", status: "Completed", type: "Video Call", address: "" },
  ]);

  const [hasProfile, setHasProfile] = useState(false);
  const [doctorProfile, setDoctorProfile] = useState({
    specialization: 'General Physician',
    experience: '5',
    hospital: 'City Health Clinic',
    fee: '150',
    bio: 'Dedicated to providing quality healthcare...'
  });

  useEffect(() => {
    const storedUser = localStorage.getItem('userData');
    if (storedUser) {
      setUserData(JSON.parse(storedUser));
    }

    const pendingData = localStorage.getItem('pendingAppointment');
    if (pendingData) {
      const doc = JSON.parse(pendingData);
      setAppointments(prev => [
        { 
          id: doc.id, 
          doctor: doc.name, 
          spec: doc.spec, 
          date: "Just Booked", 
          time: "TBD", 
          status: "Upcoming", 
          type: "Pending Confirmation", 
          address: "Hospital Details Pending"
        },
        ...prev
      ]);
      localStorage.removeItem('pendingAppointment');
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("userToken");
    localStorage.removeItem("userData");
    navigate('/');
  };

  const handleProfileDelete = () => {
    if(window.confirm("Are you sure you want to remove your public profile? Patients won't be able to book you anymore.")) {
      localStorage.removeItem('doctor_profile_published');
      setHasProfile(false);
      alert("Doctor Profile removed successfully!");
    }
  };

  const handleProfileUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('doctor_profile_published', JSON.stringify(doctorProfile));
    setHasProfile(true);
    alert("Doctor Profile published successfully! You are now visible on the home page.");
    setActiveTab('appointments');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="container mx-auto mt-8 px-4 pb-20">
        <div className="flex flex-col md:flex-row gap-8">
          
          <aside className="w-full md:w-64 shrink-0">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex flex-col items-center border-b border-gray-100 pb-6 mb-6">
                <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4 text-3xl font-bold">
                  {userData ? userData.fullName.substring(0,2).toUpperCase() : 'JD'}
                </div>
                <h3 className="text-xl font-bold text-dark">{userData ? userData.fullName : 'John Doe'}</h3>
                <p className="text-gray-500 text-sm font-medium">{userData ? userData.role : 'Patient Account'}</p>
              </div>
              
              <nav className="space-y-2">
                <button 
                  onClick={() => setActiveTab('appointments')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition ${activeTab === 'appointments' ? 'bg-primary text-white' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                  <Calendar className="w-5 h-5" />
                  {userData?.role === 'DOCTOR' ? 'My Schedule' : 'My Appointments'}
                </button>
                <button 
                  onClick={() => setActiveTab('profile')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition ${activeTab === 'profile' ? 'bg-primary text-white' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                  <User className="w-5 h-5" />
                  {userData?.role === 'DOCTOR' ? 'Doctor Profile' : 'Profile Settings'}
                </button>
                {userData?.role === 'PATIENT' && (
                  <Link to="/" className="w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-gray-600 hover:bg-gray-50 transition">
                    <Search className="w-5 h-5" />
                    Find a Doctor
                  </Link>
                )}
                <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-red-600 hover:bg-red-50 transition mt-4">
                  Logout
                </button>
              </nav>
            </div>
          </aside>

          <div className="flex-1">
            {userData?.role === 'DOCTOR' && activeTab === 'profile' ? (
              <div className="space-y-6">
                {!hasProfile ? (
                  <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-2 bg-primary/10 rounded-lg text-primary">
                        <Edit3 className="w-6 h-6" />
                      </div>
                      <h2 className="text-2xl font-bold text-dark">Build Your Professional Profile</h2>
                    </div>
                    
                    <form onSubmit={handleProfileUpdate} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Primary Specialization</label>
                          <input 
                            type="text" required placeholder="e.g. Cardiologist"
                            value={doctorProfile.specialization}
                            onChange={(e) => setDoctorProfile({...doctorProfile, specialization: e.target.value})}
                            className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:ring-1 focus:ring-primary text-dark"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Years of Experience</label>
                          <input 
                            type="number" required placeholder="Ex: 8"
                            value={doctorProfile.experience}
                            onChange={(e) => setDoctorProfile({...doctorProfile, experience: e.target.value})}
                            className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:ring-1 focus:ring-primary text-dark"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Hospital Affiliation</label>
                          <input 
                            type="text" required placeholder="e.g. Apollo City Hospital"
                            value={doctorProfile.hospital}
                            onChange={(e) => setDoctorProfile({...doctorProfile, hospital: e.target.value})}
                            className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:ring-1 focus:ring-primary text-dark"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Consultation Fee ($)</label>
                          <input 
                            type="number" required placeholder="Ex: 150"
                            value={doctorProfile.fee}
                            onChange={(e) => setDoctorProfile({...doctorProfile, fee: e.target.value})}
                            className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:ring-1 focus:ring-primary text-dark"
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Professional Bio</label>
                        <textarea 
                          rows={4} placeholder="Briefly describe your expertise and approach to patient care..."
                          value={doctorProfile.bio}
                          onChange={(e) => setDoctorProfile({...doctorProfile, bio: e.target.value})}
                          className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:ring-1 focus:ring-primary text-dark resize-none"
                        ></textarea>
                      </div>
                      
                      <button type="submit" className="btn-primary px-10 py-3 shadow-lg shadow-primary/30">
                        Publish My Profile
                      </button>
                    </form>
                  </div>
                ) : (
                  <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-start mb-8">
                       <div className="flex items-center gap-4">
                        <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center text-white text-3xl font-bold">
                          {userData?.fullName?.substring(0,2).toUpperCase()}
                        </div>
                        <div>
                          <h2 className="text-2xl font-bold text-dark">{userData?.fullName}</h2>
                          <p className="text-primary font-semibold">{doctorProfile.specialization}</p>
                        </div>
                      </div>
                      <button 
                        onClick={handleProfileDelete}
                        className="flex items-center gap-2 text-red-600 font-bold hover:bg-red-50 px-4 py-2 rounded-lg transition"
                      >
                        <Trash2 className="w-5 h-5" />
                        Delete Page
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                      <div className="p-4 bg-gray-50 rounded-xl">
                        <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">Experience</p>
                        <p className="text-xl font-bold text-dark">{doctorProfile.experience} Years</p>
                      </div>
                      <div className="p-4 bg-gray-50 rounded-xl">
                        <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">Fees</p>
                        <p className="text-xl font-bold text-dark">${doctorProfile.fee}</p>
                      </div>
                      <div className="p-4 bg-gray-50 rounded-xl">
                        <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">Hospital</p>
                        <p className="text-xl font-bold text-dark">{doctorProfile.hospital}</p>
                      </div>
                    </div>

                    <div className="border-t border-gray-100 pt-6">
                      <h4 className="font-bold text-dark mb-4">About Me</h4>
                      <p className="text-gray-600 leading-relaxed">{doctorProfile.bio}</p>
                    </div>

                    <button 
                      onClick={() => setHasProfile(false)}
                      className="mt-10 flex items-center gap-2 text-primary font-bold hover:underline"
                    >
                      <Edit3 className="w-5 h-5" />
                      Edit My Profile Information
                    </button>
                  </div>
                )}
              </div>
            ) : userData?.role === 'PATIENT' && activeTab === 'appointments' ? (
              <div className="space-y-6">
                <div className="flex justify-between items-center bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                  <h2 className="text-2xl font-bold text-dark">My Appointments</h2>
                  <Link to="/" className="btn-primary">Book New</Link>
                </div>

                <div className="space-y-4">
                  {appointments.map((apt) => (
                    <div key={apt.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col sm:flex-row gap-6 justify-between items-start sm:items-center">
                      <div className="flex gap-4">
                        <div className="w-16 h-16 rounded-xl bg-gray-100 flex items-center justify-center shrink-0">
                          <img src={`https://api.dicebear.com/7.x/notionists/svg?seed=Doc${apt.id}&backgroundColor=e2e8f0`} alt={apt.doctor} className="w-full h-full rounded-xl"/>
                        </div>
                        <div>
                          <div className="flex items-center gap-3 mb-1">
                            <h4 className="text-lg font-bold text-dark">{apt.doctor}</h4>
                            <span className={`text-xs font-bold px-2 py-1 rounded-full ${apt.status === 'Upcoming' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                              {apt.status}
                            </span>
                          </div>
                          <p className="text-sm text-secondary font-medium mb-2">{apt.spec}</p>
                          <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                            <div className="flex items-center gap-1"><Calendar className="w-4 h-4"/> {apt.date}</div>
                            <div className="flex items-center gap-1"><Clock className="w-4 h-4"/> {apt.time}</div>
                            {apt.type === 'In-Person' ? (
                              <div className="flex items-center gap-1"><MapPin className="w-4 h-4"/> {apt.address}</div>
                            ) : (
                              <div className="flex items-center gap-1 text-purple-600"><Video className="w-4 h-4"/> {apt.type}</div>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="w-full sm:w-auto flex sm:flex-col gap-2 shrink-0">
                        {apt.status === 'Upcoming' ? (
                          <>
                            <button className="flex-1 sm:flex-none px-4 py-2 bg-primary/10 text-primary font-medium rounded-lg hover:bg-primary/20 transition">Manage</button>
                            <button className="flex-1 sm:flex-none px-4 py-2 border border-red-200 text-red-600 font-medium rounded-lg hover:bg-red-50 transition">Cancel</button>
                          </>
                        ) : (
                          <>
                            <button className="flex-1 sm:flex-none px-4 py-2 border border-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition flex items-center justify-center gap-2">
                              <FileText className="w-4 h-4"/> Prescription
                            </button>
                            <button className="flex-1 sm:flex-none px-4 py-2 bg-primary text-white font-medium rounded-lg hover:bg-opacity-90 transition">Book Again</button>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : userData?.role === 'DOCTOR' && activeTab === 'appointments' ? (
              <div className="bg-white p-12 rounded-xl shadow-sm border border-gray-100 text-center">
                 <div className="w-20 h-20 bg-primary/5 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-10 h-10" />
                </div>
                <h2 className="text-2xl font-bold text-dark mb-2">No Active Appointments</h2>
                <p className="text-gray-500 mb-6">When patients book you, their requests will appear here for you to manage.</p>
                <div className="flex justify-center gap-4">
                  <button onClick={() => setActiveTab('profile')} className="btn-primary">Complete Profile First</button>
                </div>
              </div>
            ) : (
               <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h2 className="text-2xl font-bold text-dark mb-6">Profile Settings</h2>
                <form className="space-y-4 max-w-lg">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input type="text" defaultValue={userData?.fullName || "John Doe"} className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:border-primary text-dark"/>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input type="email" defaultValue={userData?.email || "johndoe@example.com"} disabled className="w-full p-3 border border-gray-200 bg-gray-50 rounded-lg outline-none text-gray-500 cursor-not-allowed"/>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                    <input type="tel" defaultValue={userData?.phone || "+1 234 567 890"} className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:border-primary text-dark"/>
                  </div>
                  <button type="button" className="btn-primary mt-4">Save Changes</button>
                </form>
              </div>
            )}
          </div>
          
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
