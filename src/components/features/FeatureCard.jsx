import React from "react";

function CardFeature  (props){
    return(
        <div key={props.idx} className="bg-gradient-to-br from-slate-50 to-white dark:from-slate-800 dark:to-slate-800/50 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-xl hover:border-violet-200 dark:hover:border-violet-700 transform hover:-translate-y-1 transition-all duration-300 group">
              <div className="mb-5 group-hover:scale-110 transition-transform duration-300">
                {props.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-3">{props.title}</h3>
              <p className="text-slate-600 dark:text-slate-400">{props.description}</p>
            </div>
    )
}

export {CardFeature}