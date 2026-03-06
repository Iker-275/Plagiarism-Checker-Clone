import React from "react";

function HeroCardAd  (props){
    return(
        <span className="px-4 py-2 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-full border border-slate-200 dark:border-slate-700 shadow-sm text-slate-700 dark:text-slate-300 font-semibold text-xs hover:shadow-md hover:border-violet-300 dark:hover:border-violet-600 transition-all duration-300">
                {props.title}
              </span>
    )
}

function HeroCardWhy  (props){
    return(
       <div className="text-center group p-3 rounded-xl bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-lg transition-all duration-300">
                <div className="text-2xl md:text-3xl font-black bg-gradient-to-r from-violet-600 to-indigo-600 dark:from-violet-400 dark:to-indigo-400 bg-clip-text text-transparent mb-0.5 group-hover:scale-110 transition-transform">
                  {props.h1}
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-400 font-medium">{props.h2}</div>
              </div>
    )
}

export {HeroCardAd,HeroCardWhy};