import React from "react";

function CardWorks  (props){
    return(
         <div
              key={props.key}
              className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-xl rounded-3xl p-8 shadow-xl shadow-slate-200/50 dark:shadow-slate-900/50 border border-slate-100 dark:border-slate-700 text-center group hover:shadow-2xl hover:shadow-violet-200/30 dark:hover:shadow-violet-900/30 transition-all duration-500 hover:-translate-y-2 animate-fade-in-up opacity-100 translate-y-0"
              style={props.style}
            >
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-violet-500 to-indigo-600 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-violet-500/30">
                {props.icon}
              </div>
              <div className="inline-flex items-center justify-center w-8 h-8 bg-violet-500 dark:bg-violet-500 text-white font-bold rounded-full mb-4 text-sm">
                {props.num}
              </div>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-4">{props.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{props.description}</p>
            </div>
    )
}

export {CardWorks}