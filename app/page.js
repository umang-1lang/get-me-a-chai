import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="flex justify-center flex-col  items-center text-white h-[44vh] px-5 gap-4 md:px-0 ">
        <div className="font-bold text-5xl flex gap-2 ">
          Buy me a Chai <span>
            <svg viewBox="0 0 64 64" width="60" height="60" fill="none" strokeLinecap="round" strokeWidth="4">
              <style>{`.s{animation:s 1.5s infinite}@keyframes s{0%{opacity:0;transform:translateY(6px)}50%{opacity:1}to{opacity:0;transform:translateY(-6px)}}`}</style>
              {[20, 30, 40].map((x, i) => <path key={x} className="s" style={{ animationDelay: `${i * 0.4}s` }} d={`M${x} 22q-5-5 0-9t0-9`} stroke="#fff" />)}
              <path d="M12 28h40v14a14 14 0 0 1-14 14H26a14 14 0 0 1-14-14z" fill="#fff" />
              <path d="M52 32c12 0 10 16-2 15M10 61h44" stroke="#fff" />
              <path d="M16 32h32" stroke="#c2782f" />
            </svg>
          </span>
        </div>
        <p>A crowdfunding platform for creators. Get funded by your fans and followers. Start now! </p>
        <div className=" flex gap-4">
          <div >
            <Link href={"/login"}>
              <button type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5">Start Here </button>
            </Link>
          </div>


          <div>
            <Link href={"/about"}>
              <button type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5">Read More</button>
            </Link>
          </div>


        </div>


      </div>
      <div className="bg-white h-1 opacity-25"></div>
      <div className="text-white container mx-auto pb-32 pt-14">
        <h2 className="text-3xl font-bold text-center md:text-center mb-14">Your Fans can buy you a Chai</h2>
        <div className="flex gap-5 justify-around ">
          <div className="item space-y-3 flex flex-col items-center justify-center">
            <svg className=" bg-slate-400 rounded-full p-2 text-black" viewBox="0 0 400 300" width={88} fill="none" strokeLinecap="round" strokeLinejoin="round">
              <style>{`.arm{transform-origin:160px 132px;animation:t .35s infinite alternate}@keyframes t{to{transform:rotate(5deg)}}`}</style>
              <path d="M105 120V210H175M140 210V270M112 272H168" stroke="#6366f1" strokeWidth="8" />
              <path d="M142 195H212V262" stroke="#60a5fa" strokeWidth="24" />
              <path d="M212 270H232M242 168H305L328 112" stroke="#cbd5e1" strokeWidth="11" />
              <path d="M140 190L160 128" stroke="#ec4899" strokeWidth="44" />
              <circle cx="170" cy="76" r="27" fill="#fcd9b6" />
              <path d="M143 80C135 35 200 35 197 66C180 68 162 62 158 90Z" fill="#422006" />
              <path d="M222 178H365M345 184V272" stroke="#14b8a6" strokeWidth="11" />
              <path className="arm" d="M160 132L180 174L244 160" stroke="#f472b6" strokeWidth="16" />
            </svg>
            <p className="font-bold">Fans want to help</p>
            <p className=" text-center"> Your fans are avilable for you to help you</p>


          </div>
          <div className="item space-y-3 flex flex-col items-center justify-center">
            <svg className=" bg-slate-400 rounded-full p-2 text-black" viewBox="0 0 64 64" width="60" height="60">
              <style>{`.c{transform-origin:32px 32px;animation:c 2s linear infinite}@keyframes c{50%{transform:rotateY(180deg)}to{transform:rotateY(360deg)}}`}</style>
              <g className="c">
                <circle cx="32" cy="32" r="28" fill="#fbbf24" stroke="#b45309" strokeWidth="4" />
                <circle cx="32" cy="32" r="20" fill="none" stroke="#d97706" strokeWidth="3" />
                <text x="32" y="42" textAnchor="middle" fontSize="28" fontWeight="bold" fill="#b45309">$</text>
              </g>
            </svg>
            <p className="font-bold">Fans want to help</p>
            <p className=" text-center"> Your fans are avilable for you to help you</p>


          </div>
          <div className="item space-y-3 flex flex-col items-center justify-center">
            <svg className=" bg-slate-400 rounded-full p-2 text-black" viewBox="0 0 120 110" width="120" height="110">
              <style>{`.l{stroke-dasharray:1 8;animation:f .8s linear infinite}.d{animation:d 1.6s ease-in-out infinite}@keyframes f{to{stroke-dashoffset:-9}}@keyframes d{50%{transform:translateY(-4px)}}`}</style>
              <path className="l" d="M22 66L48 32M60 58V42M98 66L72 32" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
              <g className="d">
                <circle cx="60" cy="22" r="18" fill="#fff" />
                <text x="60" y="31" textAnchor="middle" fontSize="26" fontWeight="bold" fill="#312e81">$</text>
              </g>
              <g fill="#fbbf24">
                <circle cx="22" cy="74" r="8" />
                <circle cx="98" cy="74" r="8" />
                <circle cx="60" cy="71" r="11" />
              </g>
              <path d="M6 102v-5a16 12 0 0 1 32 0v5zM82 102v-5a16 12 0 0 1 32 0v5z" fill="#3b82f6" />
              <path d="M38 108v-8a22 15 0 0 1 44 0v8z" fill="#60a5fa" />
            </svg>
            <p className="font-bold">Fans want to help</p>
            <p className=" text-center"> Your fans are avilable for you to help you</p>



          </div>

        </div>
      </div>

      <div className="bg-white h-1 opacity-25"></div>

      <div className="text-white container mx-auto pb-32 pt-14">
        <h2 className="text-3xl font-bold text-center mb-14">Learn about us</h2>
        <div className="w-[90%]   h-[40vh] md:w-[50%] md:h-[40vh] lg:w-[50%] lg:h-[40vh] xl:w-[50%] xl:h-[40vh]">
          <video 
            src="/Get-me-a-Chai.mp4"
            controls
            autoPlay
            muted
            loop
            playsInline
            className="block mx-auto w-full max-w-2xl rounded-lg"
          />

        </div>



      </div>



    </>




  );
}
