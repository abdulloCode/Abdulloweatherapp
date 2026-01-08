import { useState, useEffect } from 'react';

function App() {
  const [ism, setism] = useState("Uychi");
  const [current, setCurrent] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const Apikey =import.meta.env.VITE_API_KEY;

  const haftaKunlari = ["Yakshanba", "Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba"];
  const haftaQisqa = ["Yak", "Du", "Se", "Cho", "Pay", "Ju", "Sha"];

  const fetchWeather = async (shaharNomi) => {
    setLoading(true);
    setError("");
    try {
      const currentRes = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${shaharNomi}&appid=${Apikey}&units=metric&lang=uz`);
      const forecastRes = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${shaharNomi}&appid=${Apikey}&units=metric&lang=uz`);

      const currentData = await currentRes.json();
      const forecastData = await forecastRes.json();

      if (currentRes.ok && forecastRes.ok) {
        setCurrent(currentData);
        const dailyData = forecastData.list.filter((item) => item.dt_txt.includes("12:00:00"));
        setForecast(dailyData);
      } else {
        setError("Shahar topilmadi!");
      }
    } catch (err) {
      setError("Tarmoq xatosi!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather("Uychi");
  }, []);

  const handlesubmit = (e) => {
    e.preventDefault();
    if (ism.trim()) fetchWeather(ism);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-cyan-500/30">
      {/* Orqa fondagi harakatlanuvchi nurli doiralar */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10 p-4 md:p-10 max-w-[1400px] mx-auto">
        
        {/* Yuqori qism: Sarlavha va Qidiruv */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-8 mb-12">
          <div className="text-center lg:text-left">
            <h1 className="text-3xl md:text-5xl font-black tracking-tighter">
              <span className="text-white">ABDULLO</span>
              <span className="text-cyan-500"> PROJECT</span>
            </h1>
            <p className="text-slate-500 font-mono text-sm tracking-widest mt-1">WEATHER INTELLIGENCE V2</p>
          </div>

          <form onSubmit={handlesubmit} className="w-full lg:max-w-md relative group">
            <input 
              type="text" 
              placeholder="Shaharni qidirish..."
              className="w-full bg-slate-900/50 border-2 border-slate-800 p-4 pl-6 rounded-2xl outline-none focus:border-cyan-500/50 focus:ring-4 focus:ring-cyan-500/5 transition-all backdrop-blur-md text-lg"
              value={ism}
              onChange={(e) => setism(e.target.value)}
            />
            <button className="absolute right-2 top-2 bottom-2 px-6 bg-cyan-600 hover:bg-cyan-500 rounded-xl transition-all font-bold text-white shadow-lg shadow-cyan-900/20">
              OK
            </button>
          </form>
        </div>

        {error && <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-center animate-shake">{error}</div>}

        {current && !loading && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* CHAP TOMON: ASOSIY KARTA */}
            <div className="lg:col-span-4 space-y-8">
              <div className="bg-gradient-to-b from-slate-900/80 to-slate-950/80 border border-slate-800 p-10 rounded-[2.5rem] backdrop-blur-xl relative overflow-hidden group">
                <div className="relative z-10">
                  <h2 className="text-4xl font-bold text-white">{current.name}</h2>
                  <p className="text-slate-400 mt-1">{haftaKunlari[new Date().getDay()]}, {new Date().getDate()}-yanvar</p>
                  
                  <div className="my-10">
                    <img 
                      src={`https://openweathermap.org/img/wn/${current.weather[0].icon}@4x.png`} 
                      className="w-40 h-40 mx-auto drop-shadow-[0_0_30px_rgba(6,182,212,0.5)]"
                      alt="icon"
                    />
                    <div className="text-8xl md:text-9xl font-black text-center mt-4 text-white">
                      {Math.round(current.main.temp)}°
                    </div>
                    <p className="text-center text-2xl capitalize text-cyan-400 font-medium tracking-wide mt-2">{current.weather[0].description}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 border-t border-slate-800 pt-8 mt-8">
                    <div className="text-center border-r border-slate-800">
                      <p className="text-slate-500 text-xs uppercase font-bold tracking-widest mb-1">Namlik</p>
                      <p className="text-xl font-bold text-white">{current.main.humidity}%</p>
                    </div>
                    <div className="text-center">
                      <p className="text-slate-500 text-xs uppercase font-bold tracking-widest mb-1">Shamol</p>
                      <p className="text-xl font-bold text-white">{current.wind.speed} m/s</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-cyan-600/10 rounded-full blur-[80px]"></div>
              </div>
            </div>

            {/* O'NG TOMON: BASHORAT VA GRAFIK ELEMENTLARI */}
            <div className="lg:col-span-8 space-y-8">
              
              {/* Haftalik Bashorat */}
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
                {forecast.map((day, index) => (
                  <div key={index} className="bg-slate-900/40 border border-slate-800 p-6 rounded-3xl backdrop-blur-md hover:bg-slate-800/60 transition-all duration-300 group">
                    <p className="text-slate-500 font-bold text-sm mb-3 group-hover:text-cyan-400 transition-colors">
                      {haftaQisqa[new Date(day.dt_txt).getDay()]}
                    </p>
                    <img 
                      src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`} 
                      className="w-16 h-16 mx-auto"
                      alt="icon"
                    />
                    <p className="text-3xl font-black text-white mt-2">{Math.round(day.main.temp)}°</p>
                    <p className="text-[10px] text-slate-500 uppercase mt-3 font-bold truncate tracking-tighter">
                      {day.weather[0].description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Qo'shimcha Panel (Dashboard uslubida) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-[2rem] backdrop-blur-md">
                  <h4 className="text-slate-400 font-bold text-sm uppercase tracking-widest mb-6 flex items-center gap-2">
                    <span className="w-2 h-2 bg-cyan-500 rounded-full"></span> Atmosfera holati
                  </h4>
                  <div className="space-y-6">
                    <div className="flex justify-between items-end">
                      <span className="text-slate-500">Havo bosimi</span>
                      <span className="text-2xl font-bold text-white">{current.main.pressure} <small className="text-xs text-slate-500 font-normal">hPa</small></span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-cyan-500 h-full w-[70%]" style={{width: `${(current.main.pressure/1200)*100}%`}}></div>
                    </div>
                    <div className="flex justify-between items-end">
                      <span className="text-slate-500">Ko'rinish darajasi</span>
                      <span className="text-2xl font-bold text-white">{current.visibility / 1000} <small className="text-xs text-slate-500 font-normal">km</small></span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-purple-500 h-full w-[90%]"></div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-cyan-600/20 to-blue-600/20 border border-cyan-500/20 p-8 rounded-[2rem] backdrop-blur-md flex flex-col justify-center items-center text-center">
                  <div className="w-20 h-20 bg-cyan-500/20 rounded-full flex items-center justify-center mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 text-cyan-400">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M3 12h2.25m.386-6.364 1.591-1.591M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Z" />
                    </svg>
                  </div>
                  <h5 className="text-xl font-bold text-white">Smart Forecast</h5>
                  <p className="text-slate-400 text-sm mt-2">Bugun ob-havo {current.weather[0].description}. Tashqariga chiqishda ehtiyot bo'ling!</p>
                </div>
              </div>

            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;