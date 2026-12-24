import { Bike, CalendarCheck, CheckCheck, MapPin, Star, TrendingUp, Utensils } from 'lucide-react';

// Small illustrative interfaces for the portfolio cards.
export function ProjectPreview({ slug }: { slug: string }) {
  return (
    <div aria-hidden="true" className="project-art flex items-center justify-center overflow-hidden h-48 sm:h-52">
      <div className="relative w-[78%] max-w-[270px] text-slate-900 group-hover:scale-[1.035] transition-transform duration-300">
        {slug === 'food-delivery' ? (
          <div className="bg-white rounded-xl p-3 shadow-xl shadow-blue-950/10">
            <div className="relative rounded-lg bg-[#eef3ff] overflow-hidden">
              <svg viewBox="0 0 240 94" className="w-full" fill="none">
                <path d="M0 17L240 65M48 0L24 94M115 0L83 94M164 0L215 94M0 81L240 18M0 50L240 98" stroke="white" strokeWidth="8" />
                <path d="M35 61L77 50L85 26L152 40L198 28" stroke="#2531da" strokeWidth="3" strokeLinejoin="round" strokeDasharray="5 4"/>
                <circle cx="35" cy="61" r="5" fill="#2531da"/>
              </svg>
              <Bike className="absolute left-[42%] top-[15%] bg-blue-700 text-white rounded-full p-1.5 size-8"/>
              <MapPin className="absolute right-[12%] top-[5%] text-blue-800" size={22}/>
            </div>
            <div className="flex gap-2 pt-3 items-center text-xs font-medium"><Utensils size={15}/> Out for delivery <CheckCheck className="ml-auto text-blue-700" size={16}/></div>
          </div>
        ) : slug === 'fitness-consultation' ? (
          <div className="mx-1">
            <div className="bg-white rounded-xl p-4 shadow-lg shadow-blue-950/10">
              <div className="flex gap-2 items-center font-medium text-xs mb-3"><CalendarCheck className="text-blue-700" size={18}/> Training session</div>
              <div className="grid grid-cols-5 gap-1">
                {['M','T','W','T','F'].map((day,i) => (
                  <div key={i} className={'text-center rounded-lg py-1.5 text-xs ' + (i === 2 ? 'bg-blue-700 text-white' : 'bg-slate-50')}>
                    {day}<span className="block font-semibold mt-1">{12 + i}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-3 w-fit ml-auto mt-2 bg-[#1d24c9] text-white rounded-xl rounded-br-sm py-2.5 px-4 text-xs shadow-lg">See you at 10 am <CheckCheck size={15}/></div>
          </div>
        ) : (
          <div className="rounded-xl bg-white shadow-lg shadow-blue-950/10 p-4">
            <div className="flex justify-between text-xs font-medium">Store activity <TrendingUp size={17} className="text-blue-700"/></div>
            <div className="h-16 mt-2 flex items-end gap-1.5 border-b">
              {[35,50,40,67,45,64,78,60,88,70,94,100].map((height,i) => (
                <span key={i} className="flex-1 rounded-t-sm bg-[#a5beff] last:bg-[#2327ed]" style={{height: height + '%'}} />
              ))}
            </div>
            <div className="flex items-center gap-1 mt-3 text-xs"><span className="mr-auto">Reviews</span>
              {[1,2,3,4,5].map(n => <Star size={13} key={n} className="fill-blue-700 text-blue-700" />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
