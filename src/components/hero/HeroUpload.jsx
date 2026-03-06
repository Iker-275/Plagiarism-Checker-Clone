
import React from "react"
import { CheckCircle2, UploadCloud, ArrowRight, Shield, CreditCard, Lock } from 'lucide-react';

function HeroCardUploadBtn  (props){
    return(
        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center mb-8 animate-fade-in-up delay-800">
              <button className="group inline-flex items-center gap-3 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white px-8 py-4 rounded-2xl text-lg font-bold shadow-xl shadow-violet-500/30 hover:shadow-2xl hover:shadow-violet-500/40 transition-all duration-300 transform hover:scale-105">
                <UploadCloud size={20} />
                {props.title}
                <ArrowRight size={20} />
              </button>
            </div>
    )
}

function StartNowBtn  (props){
    return(
        <div className="text-center mt-12">
          <button className="inline-flex items-center gap-3 bg-gradient-to-r from-violet-500 to-indigo-500 hover:from-violet-600 hover:to-indigo-600 text-white px-10 py-4 rounded-full text-lg font-bold shadow-lg shadow-violet-500/30 hover:shadow-xl hover:shadow-violet-500/40 transition-all duration-300 transform hover:scale-105">
            <UploadCloud size={20} />
            {props.title}
          </button>
        </div>
    )
}

function StartNowCta (props){
    return(
        <button className="inline-flex items-center gap-3 bg-white text-violet-700 hover:text-violet-800 px-12 py-5 rounded-2xl text-xl font-bold shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 group">
          <UploadCloud size={24} />
          {props.title}
        </button>
    )
}

export {HeroCardUploadBtn,StartNowBtn,StartNowCta}